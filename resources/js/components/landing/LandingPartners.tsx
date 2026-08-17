import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

const partners = [
    'OJK',
    'KSEI',
    'KPEI',
    'BI',
    'BI Jabar',
    'BI Jateng',
    'BI Jatim',
    'BI Sulsel',
];

export default function LandingPartners() {
    return (
        <section
            className="mx-auto max-w-7xl px-6 py-12 text-center"
            id="partners"
        >
            <Reveal>
                <h2 className="mb-4 text-3xl font-bold">
                    Trusted by Regulators & Industry
                </h2>
                <p className="mx-auto mb-10 max-w-md text-gray-600">
                    Platform TKMI dibangun sesuai kerangka regulasi OJK dan
                    terintegrasi dengan infrastruktur pasar modal Indonesia.
                </p>
            </Reveal>
            <StaggerGroup
                className="flex flex-wrap items-center justify-center gap-6"
                staggerDelay={0.05}
            >
                {partners.map((partner) => (
                    <StaggerItem key={partner}>
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-700">
                            {partner}
                        </div>
                    </StaggerItem>
                ))}
            </StaggerGroup>
        </section>
    );
}
