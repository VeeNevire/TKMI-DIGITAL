import { Head } from '@inertiajs/react';

import LandingAdvantages from '@/components/landing/LandingAdvantages';
import LandingBanner from '@/components/landing/LandingBanner';
import LandingCta from '@/components/landing/LandingCta';
import LandingDetails from '@/components/landing/LandingDetails';
import LandingFeatures from '@/components/landing/LandingFeatures';
import LandingFooter from '@/components/landing/LandingFooter';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingHero from '@/components/landing/LandingHero';
import LandingPartners from '@/components/landing/LandingPartners';

export default function Landing() {
    return (
        <>
            <Head title="Beranda" />

            <main className="font-jakarta overflow-x-clip bg-brand-off-white text-brand-charcoal antialiased">
                <LandingHeader />
                <LandingHero />
                <LandingFeatures />
                <LandingBanner />
                <LandingAdvantages />
                <LandingDetails />
                <LandingPartners />
                <LandingCta />
                <LandingFooter />
            </main>
        </>
    );
}
