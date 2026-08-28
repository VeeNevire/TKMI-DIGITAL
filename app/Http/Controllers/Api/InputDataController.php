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
    public function importPage(): Response
    {
        return Inertia::render('import');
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
            'assessment_period_id' => ['nullable', 'exists:assessment_periods,id'],
        ]);
        if (! empty($data['assessment_period_id'])) {
            $this->assertPeriodBelongsToOrganization($data['assessment_period_id'], $request->user()->organization_id);
        }

        $importId = DB::table('data_imports')->insertGetId(['organization_id' => $request->user()->organization_id, 'assessment_period_id' => $data['assessment_period_id'] ?? null, 'uploaded_by' => $request->user()->id, 'filename' => $data['file']->getClientOriginalName(), 'file_hash' => hash_file('sha256', $data['file']->getRealPath()), 'status' => 'processing', 'created_at' => now(), 'updated_at' => now()]);
        try {
            $rows = $this->readWorkbook($data['file']);
            abort_if(($rows['KPMR_Input'] || $rows['Factor_Input']) && empty($data['assessment_period_id']), 422, 'Assessment period wajib dipilih untuk KPMR atau Factor input.');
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

    private function excelDate(string|int|float $value): string
    {
        return is_numeric($value) ? date('Y-m-d', strtotime('1899-12-30 + '.((int) $value).' days')) : date('Y-m-d', strtotime((string) $value));
    }

    private function assertPeriodBelongsToOrganization(int $periodId, int $organizationId): void
    {
        abort_unless(DB::table('assessment_periods')->where('id', $periodId)->where('organization_id', $organizationId)->exists(), 422);
    }
}
