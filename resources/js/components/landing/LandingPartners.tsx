import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

import { SectionHeading } from './Clay';

const ecosystem = [
    'KRI',
    'KPMR',
    'AUM',
    'Audit Trail',
    'Excel',
    'PDF',
    'Workflow',
    'Action Plan',
];

export default function LandingPartners() {
    return (
        <section
            className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 md:py-20"
            id="partners"
        >
            <Reveal>
                <SectionHeading
                    align="center"
                    className="max-w-3xl"
                    description="TKMI Digital menyatukan istilah, dokumen, dan alur yang digunakan tim risiko, kepatuhan, dan operasional investasi."
                    eyebrow="Bahasa kerja yang familiar"
                    title="Dirancang untuk proses risiko dan kepatuhan."
                />
            </Reveal>
            <StaggerGroup className="mt-10 flex flex-wrap justify-center gap-3">
                {ecosystem.map((item) => (
                    <StaggerItem key={item}>
                        <div className="clay-menu rounded-2xl px-5 py-3 text-sm font-bold text-clay-olive">
                            {item}
                        </div>
                    </StaggerItem>
                ))}
            </StaggerGroup>
        </section>
    );
}
