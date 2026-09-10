<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use DOMDocument;
use DOMXPath;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use ZipArchive;

class InputDataController extends Controller
{
    /**
     * The 4 sheets the importer understands, with their required columns and a couple of
     * example rows — used to build the downloadable .xlsx template.
     */
    private const TEMPLATE_SHEETS = [
        // Data laporan bulanan MI per fund: AUM, NAB, komposisi portofolio, likuiditas, transaksi.
        'Fund_Data' => [
            'headers' => ['fund_code', 'source_code', 'metric_code', 'date', 'value'],
            'rows' => [
                ['RD001', 'MANUAL', 'AUM', '2026-06-30', 150000000000],
                ['RD001', 'MANUAL', 'NAB_PER_UNIT', '2026-06-30', 1250.75],
                ['RD001', 'MANUAL', 'LIQUID_ASSET_PCT', '2026-06-30', 32.4],
                ['RD001', 'MANUAL', 'PORTFOLIO_EQUITY_PCT', '2026-06-30', 55.0],
                ['RD001', 'MANUAL', 'TRANSACTION_VALUE', '2026-06-30', 4200000000],
                ['RD002', 'MANUAL', 'AUM', '2026-06-30', 89000000000],
                ['RD002', 'MANUAL', 'NAB_PER_UNIT', '2026-06-30', 980.1],
            ],
        ],
        // Data laporan bulanan MI level perusahaan: total AUM/NAB, capital adequacy, likuiditas,
        // manajemen & operasional, plus makro & pasar (kalau dipakai formula KRI).
        'MI_Data' => [
            'headers' => ['source_code', 'metric_code', 'date', 'value'],
            'rows' => [
                ['MANUAL', 'TOTAL_AUM', '2026-06-30', 239000000000],
                ['MANUAL', 'TOTAL_NAB', '2026-06-30', 236500000000],
                ['MANUAL', 'CAPITAL_ADEQUACY_RATIO', '2026-06-30', 145.2],
                ['MANUAL', 'LIQUIDITY_RATIO', '2026-06-30', 28.5],
                ['MANUAL', 'TRANSACTION_VOLUME', '2026-06-30', 812],
                ['MANUAL', 'STAFF_TURNOVER_RATIO', '2026-06-30', 4.1],
                ['MANUAL', 'MARKET_INDEX_RETURN', '2026-06-30', 1.8],
            ],
        ],
        // Data risiko & KRI — risk_code harus cocok dengan Risk Type yang aktif di Configuration
        // (10 tipe default: MARKET, LIQUIDITY, CREDIT, CONCENTRATION, OPERATIONAL, LEGAL,
        // COMPLIANCE, REPUTATION, STRATEGIC, INVESTMENT). Skor 1 (terbaik) s/d 5 (terburuk).
        'KPMR_Input' => [
            'headers' => ['period_code', 'risk_code', 'score'],
            'rows' => [
                ['Q3-2026', 'MARKET', 2],
                ['Q3-2026', 'LIQUIDITY', 1],
                ['Q3-2026', 'CREDIT', 2],
                ['Q3-2026', 'CONCENTRATION', 3],
                ['Q3-2026', 'OPERATIONAL', 2],
                ['Q3-2026', 'LEGAL', 1],
                ['Q3-2026', 'COMPLIANCE', 1],
                ['Q3-2026', 'REPUTATION', 2],
                ['Q3-2026', 'STRATEGIC', 2],
                ['Q3-2026', 'INVESTMENT', 2],
            ],
        ],
        // Data keuangan/capital adequacy, manajemen & operasional, dan makro & pasar — factor_code
        // harus cocok dengan Weight yang aktif di Configuration (default 40/30/20/10%).
        'Factor_Input' => [
            'headers' => ['period_code', 'factor_code', 'score'],
            'rows' => [
                ['Q3-2026', 'CAPITAL_EARNINGS', 2],
                ['Q3-2026', 'ASSET_QUALITY_LIQUIDITY', 2],
                ['Q3-2026', 'MANAGEMENT_OPERATIONS', 1],
                ['Q3-2026', 'MARKET_MACRO', 3],
            ],
        ],
    ];

    public function importPage(): Response
    {
        return Inertia::render('import');
    }

    /**
     * Download a ready-to-fill .xlsx template with the 4 sheets, headers, and example rows
     * that importExcel() expects — built by hand with ZipArchive (no PhpSpreadsheet dependency),
     * the same way readWorkbook() parses .xlsx by hand.
     */
    public function downloadTemplate(): \Symfony\Component\HttpFoundation\BinaryFileResponse
    {
        return response()->download($this->buildTemplateWorkbook(), 'template-import-tkmi.xlsx', [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ])->deleteFileAfterSend();
    }

    public function storeFund(Request $request): JsonResponse
    {
        $data = $request->validate(['code' => ['required', 'string', 'max:100'], 'name' => ['required', 'string', 'max:255'], 'fund_type' => ['nullable', 'string', 'max:100'], 'aum' => ['nullable', 'numeric', 'min:0']]);
        $id = DB::table('funds')->insertGetId([...$data, 'organization_id' => $request->user()->organization_id, 'status' => 'active', 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(DB::table('funds')->find($id), 201);
    }

    public function storeMiMetric(Request $request): JsonResponse
    {
        $data = $request->validate(['metric_code' => ['required', 'string', 'max:100'], 'observed_on' => ['required', 'date'], 'value' => ['required', 'numeric'], 'metadata' => ['nullable', 'array']]);
        DB::table('raw_mi_metrics')->upsert([[...$data, 'organization_id' => $request->user()->organization_id, 'metadata' => isset($data['metadata']) ? json_encode($data['metadata']) : null, 'created_at' => now(), 'updated_at' => now()]], ['organization_id', 'metric_code', 'observed_on'], ['value', 'metadata', 'updated_at']);

        return response()->json(['message' => 'MI metric saved']);
    }

    public function storeKpmr(Request $request): JsonResponse
    {
        $data = $request->validate(['assessment_period_id' => ['required', 'exists:assessment_periods,id'], 'component_code' => ['required', 'string', 'max:100'], 'value' => ['nullable', 'numeric'], 'payload' => ['nullable', 'array']]);
        $this->assertPeriodBelongsToOrganization($data['assessment_period_id'], $request->user()->organization_id);
        DB::table('kpmr_inputs')->upsert([[...$data, 'payload' => isset($data['payload']) ? json_encode($data['payload']) : null, 'created_at' => now(), 'updated_at' => now()]], ['assessment_period_id', 'component_code'], ['value', 'payload', 'updated_at']);

        return response()->json(['message' => 'KPMR input saved']);
    }

    public function storeFactor(Request $request): JsonResponse
    {
        $data = $request->validate(['assessment_period_id' => ['required', 'exists:assessment_periods,id'], 'factor_code' => ['required', 'string', 'max:100'], 'value' => ['nullable', 'numeric'], 'payload' => ['nullable', 'array']]);
        $this->assertPeriodBelongsToOrganization($data['assessment_period_id'], $request->user()->organization_id);
        DB::table('factor_inputs')->upsert([[...$data, 'payload' => isset($data['payload']) ? json_encode($data['payload']) : null, 'created_at' => now(), 'updated_at' => now()]], ['assessment_period_id', 'factor_code'], ['value', 'payload', 'updated_at']);

        return response()->json(['message' => 'Factor input saved']);
    }

    public function importExcel(Request $request): JsonResponse
    {
        $data = $request->validate([
            'file' => ['required', 'file', 'mimes:xlsx', 'max:10240'],
            'assessment_period_id' => ['required', 'exists:assessment_periods,id'],
        ]);
        $this->assertPeriodBelongsToOrganization($data['assessment_period_id'], $request->user()->organization_id);

        $importId = DB::table('data_imports')->insertGetId(['organization_id' => $request->user()->organization_id, 'assessment_period_id' => $data['assessment_period_id'], 'uploaded_by' => $request->user()->id, 'filename' => $data['file']->getClientOriginalName(), 'file_hash' => hash_file('sha256', $data['file']->getRealPath()), 'status' => 'processing', 'created_at' => now(), 'updated_at' => now()]);
        try {
            $rows = $this->readWorkbook($data['file']);
            $count = DB::transaction(function () use ($rows, $request, $importId, $data): int {
                $total = 0;
                foreach ($rows['Fund_Data'] as $row) {
                    $fundId = DB::table('funds')->where('organization_id', $request->user()->organization_id)->where('code', $row['fund_code'])->value('id') ?? DB::table('funds')->insertGetId(['organization_id' => $request->user()->organization_id, 'code' => $row['fund_code'], 'name' => $row['fund_code'], 'status' => 'active', 'created_at' => now(), 'updated_at' => now()]);
                    DB::table('raw_fund_metrics')->upsert([['fund_id' => $fundId, 'data_import_id' => $importId, 'metric_code' => $row['metric_code'], 'observed_on' => $this->excelDate($row['date']), 'value' => $row['value'], 'created_at' => now(), 'updated_at' => now()]], ['fund_id', 'metric_code', 'observed_on'], ['value', 'data_import_id', 'updated_at']);
                    $total++;
                }
                foreach ($rows['MI_Data'] as $row) {
                    DB::table('raw_mi_metrics')->upsert([['organization_id' => $request->user()->organization_id, 'data_import_id' => $importId, 'metric_code' => $row['metric_code'], 'observed_on' => $this->excelDate($row['date']), 'value' => $row['value'], 'created_at' => now(), 'updated_at' => now()]], ['organization_id', 'metric_code', 'observed_on'], ['value', 'data_import_id', 'updated_at']);
                    $total++;
                }
                foreach ($rows['KPMR_Input'] as $row) {
                    DB::table('kpmr_inputs')->upsert([['assessment_period_id' => $data['assessment_period_id'], 'component_code' => $row['risk_code'], 'value' => $row['score'], 'payload' => json_encode(['evidence_note' => $row['evidence_note'] ?? null]), 'data_import_id' => $importId, 'created_at' => now(), 'updated_at' => now()]], ['assessment_period_id', 'component_code'], ['value', 'payload', 'data_import_id', 'updated_at']);
                    $total++;
                }
                foreach ($rows['Factor_Input'] as $row) {
                    DB::table('factor_inputs')->upsert([['assessment_period_id' => $data['assessment_period_id'], 'factor_code' => $row['factor_code'], 'value' => $row['score'], 'payload' => json_encode(['note' => $row['note'] ?? null]), 'data_import_id' => $importId, 'created_at' => now(), 'updated_at' => now()]], ['assessment_period_id', 'factor_code'], ['value', 'payload', 'data_import_id', 'updated_at']);
                    $total++;
                }

                return $total;
            });
            DB::table('data_imports')->where('id', $importId)->update(['status' => 'completed', 'row_count' => $count, 'updated_at' => now()]);

            return response()->json(['import_id' => $importId, 'status' => 'completed', 'row_count' => $count]);
        } catch (\Throwable $exception) {
            DB::table('data_imports')->where('id', $importId)->update(['status' => 'failed', 'errors' => json_encode(['message' => $exception->getMessage()]), 'updated_at' => now()]);
            throw $exception;
        }
    }

    private function readWorkbook(UploadedFile $file): array
    {
        $zip = new ZipArchive;
        abort_unless($zip->open($file->getRealPath()) === true, 422, 'File Excel tidak valid.');
        $shared = $this->sharedStrings($zip);
        $workbook = $this->xml($zip, 'xl/workbook.xml');
        $relationships = $this->xml($zip, 'xl/_rels/workbook.xml.rels');
        $targets = [];
        foreach ((new DOMXPath($relationships))->evaluate('//*[local-name()="Relationship"]') as $relationship) {
            $targets[$relationship->getAttribute('Id')] = 'xl/'.ltrim($relationship->getAttribute('Target'), '/');
        }
        $required = ['Fund_Data' => ['fund_code', 'source_code', 'metric_code', 'date', 'value'], 'MI_Data' => ['source_code', 'metric_code', 'date', 'value'], 'KPMR_Input' => ['period_code', 'risk_code', 'score'], 'Factor_Input' => ['period_code', 'factor_code', 'score']];
        $result = array_fill_keys(array_keys($required), []);
        foreach ((new DOMXPath($workbook))->evaluate('//*[local-name()="sheet"]') as $sheet) {
            $name = $sheet->getAttribute('name');
            if (! isset($required[$name])) {
                continue;
            }
            $xml = $this->xml($zip, $targets[$sheet->getAttribute('r:id')] ?? '');
            $rows = (new DOMXPath($xml))->evaluate('//*[local-name()="row"]');
            $headers = [];
            foreach ($rows as $rowIndex => $row) {
                $values = $this->rowValues($row, $shared);
                if ($rowIndex === 0) {
                    $headers = array_map(fn ($value) => strtolower(trim((string) $value)), $values);

                    continue;
                }
                if (! array_filter($values, fn ($value) => $value !== '')) {
                    continue;
                }
                $mapped = [];
                foreach ($headers as $index => $header) {
                    $mapped[$header] = $values[$index] ?? null;
                }
                foreach ($required[$name] as $header) {
                    abort_if(! array_key_exists($header, $mapped), 422, "Kolom {$header} tidak ditemukan pada {$name}.");
                }
                $result[$name][] = $mapped;
            }
        }
        $zip->close();

        return $result;
    }

    private function xml(ZipArchive $zip, string $path): DOMDocument
    {
        $document = new DOMDocument;
        $document->loadXML($zip->getFromName($path) ?: '');

        return $document;
    }

    private function sharedStrings(ZipArchive $zip): array
    {
        $xml = $zip->getFromName('xl/sharedStrings.xml');
        if (! $xml) {
            return [];
        } $document = new DOMDocument;
        $document->loadXML($xml);
        $values = [];
        foreach ((new DOMXPath($document))->evaluate('//*[local-name()="si"]') as $item) {
            $values[] = trim($item->textContent);
        }

        return $values;
    }

    private function rowValues(\DOMElement $row, array $shared): array
    {
        $values = [];
        foreach ((new DOMXPath($row->ownerDocument))->evaluate('./*[local-name()="c"]', $row) as $cell) {
            $value = (new DOMXPath($row->ownerDocument))->evaluate('string(./*[local-name()="v"])', $cell);
            $values[] = $cell->getAttribute('t') === 's' ? ($shared[(int) $value] ?? '') : $value;
        }

        return $values;
    }

    /**
     * Hand-build a minimal but valid .xlsx (OOXML) package for the template, using ZipArchive
     * directly instead of a spreadsheet library — mirrors readWorkbook()'s hand-rolled parsing.
     */
    private function buildTemplateWorkbook(): string
    {
        $sharedStrings = [];
        $stringIndex = function (string $value) use (&$sharedStrings): int {
            $key = array_search($value, $sharedStrings, true);
            if ($key !== false) {
                return $key;
            }
            $sharedStrings[] = $value;

            return count($sharedStrings) - 1;
        };

        $sheetXmls = [];
        foreach (self::TEMPLATE_SHEETS as $sheet) {
            $rows = '<row r="1">';
            foreach ($sheet['headers'] as $col => $header) {
                $rows .= '<c r="'.$this->cellRef($col, 1).'" t="s" s="1"><v>'.$stringIndex($header).'</v></c>';
            }
            $rows .= '</row>';
            foreach ($sheet['rows'] as $rowIndex => $values) {
                $r = $rowIndex + 2;
                $rows .= '<row r="'.$r.'">';
                foreach ($values as $col => $value) {
                    $ref = $this->cellRef($col, $r);
                    $rows .= is_string($value)
                        ? '<c r="'.$ref.'" t="s"><v>'.$stringIndex($value).'</v></c>'
                        : '<c r="'.$ref.'"><v>'.$value.'</v></c>';
                }
                $rows .= '</row>';
            }
            $sheetXmls[] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'.$rows.'</sheetData></worksheet>';
        }

        $sheetNames = array_keys(self::TEMPLATE_SHEETS);
        $sheetCount = count($sheetNames);
        $sharedStringsXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="'.count($sharedStrings).'" uniqueCount="'.count($sharedStrings).'">'
            .implode('', array_map(fn ($value) => '<si><t>'.htmlspecialchars($value, ENT_XML1).'</t></si>', $sharedStrings))
            .'</sst>';

        $path = tempnam(sys_get_temp_dir(), 'tkmi_template').'.xlsx';
        $zip = new ZipArchive;
        $zip->open($path, ZipArchive::CREATE | ZipArchive::OVERWRITE);
        $zip->addFromString('[Content_Types].xml', $this->templateContentTypesXml($sheetCount));
        $zip->addFromString('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
        $zip->addFromString('xl/workbook.xml', $this->templateWorkbookXml($sheetNames));
        $zip->addFromString('xl/_rels/workbook.xml.rels', $this->templateWorkbookRelsXml($sheetCount));
        $zip->addFromString('xl/styles.xml', $this->templateStylesXml());
        $zip->addFromString('xl/sharedStrings.xml', $sharedStringsXml);
        foreach ($sheetXmls as $index => $xml) {
            $zip->addFromString('xl/worksheets/sheet'.($index + 1).'.xml', $xml);
        }
        $zip->close();

        return $path;
    }

    private function cellRef(int $col, int $row): string
    {
        $letters = '';
        $col++;
        while ($col > 0) {
            $letters = chr(65 + ($col - 1) % 26).$letters;
            $col = intdiv($col - 1, 26);
        }

        return $letters.$row;
    }

    private function templateContentTypesXml(int $sheetCount): string
    {
        $overrides = '';
        for ($i = 1; $i <= $sheetCount; $i++) {
            $overrides .= '<Override PartName="/xl/worksheets/sheet'.$i.'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
        }

        return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>'.$overrides.'</Types>';
    }

    private function templateWorkbookXml(array $sheetNames): string
    {
        $sheets = '';
        foreach ($sheetNames as $index => $name) {
            $id = $index + 1;
            $sheets .= '<sheet name="'.htmlspecialchars($name, ENT_XML1).'" sheetId="'.$id.'" r:id="rId'.$id.'"/>';
        }

        return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'.$sheets.'</sheets></workbook>';
    }

    private function templateWorkbookRelsXml(int $sheetCount): string
    {
        $rels = '';
        for ($i = 1; $i <= $sheetCount; $i++) {
            $rels .= '<Relationship Id="rId'.$i.'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'.$i.'.xml"/>';
        }
        $rels .= '<Relationship Id="rId'.($sheetCount + 1).'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>';
        $rels .= '<Relationship Id="rId'.($sheetCount + 2).'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';

        return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'.$rels.'</Relationships>';
    }

    private function templateStylesXml(): string
    {
        return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>';
    }

    private function excelDate(string|int|float $value): string
    {
        return is_numeric($value) ? date('Y-m-d', strtotime('1899-12-30 + '.((int) $value).' days')) : date('Y-m-d', strtotime((string) $value));
    }

    private function assertPeriodBelongsToOrganization(int $periodId, int $organizationId): void
    {
        abort_unless(DB::table('assessment_periods')->where('id', $periodId)->where('organization_id', $organizationId)->exists(), 422);
    }
}
