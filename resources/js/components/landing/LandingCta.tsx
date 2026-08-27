import { ArrowRight, Shield } from 'lucide-react';
import { motion } from 'motion/react';

import { Reveal } from '@/lib/animation';

export default function LandingCta() {
    return (
        <section className="mx-auto max-w-4xl px-6 py-20 text-center" id="cta">
            <Reveal>
                <h2 className="mb-8 text-4xl font-bold">
                    Ready to Transform Your <br /> Risk Governance?
                </h2>
            </Reveal>
            <Reveal delay={0.15} y={16}>
                <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
                    <motion.a
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center space-x-2 rounded-full bg-brand-charcoal px-8 py-4 font-medium text-brand-off-white hover:bg-brand-charcoal/90"
                        href="#modules"
                    >
                        <Shield className="h-5 w-5" />
                        <span>Explore Modules</span>
                    </motion.a>
                    <motion.a
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center space-x-2 rounded-full border-2 border-gray-300 px-8 py-4 font-medium text-gray-700 hover:bg-gray-50"
                        href="/login"
                    >
                        <span>Log In to Dashboard</span>
                        <ArrowRight className="h-5 w-5" />
                    </motion.a>
                </div>
            </Reveal>
        </section>
    );
}
