import { ArrowRight, Gauge, Shield, X } from 'lucide-react';

import { Reveal } from '@/lib/animation';

function InstagramIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
    );
}

export default function LandingFooter() {
    return (
        <footer
            className="mx-auto mt-12 max-w-7xl rounded-t-[40px] bg-gray-900 px-6 py-16 text-white"
            id="contact"
        >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                <Reveal className="col-span-1">
                    <div className="mb-4 flex items-center space-x-2">
                        <span className="text-xl font-bold tracking-tight">
                            TKMI{' '}
                            <span className="text-brand-lime">DIGITAL</span>
                        </span>
                        <span className="h-2 w-2 rounded-full bg-brand-lime" />
                    </div>
                    <p className="text-sm text-gray-400">
                        Enterprise Investment Manager Governance, Risk &
                        Compliance Platform. Dibangun untuk regulasi OJK,
                        digunakan oleh Manajer Investasi terkemuka.
                    </p>
                </Reveal>
                <Reveal className="col-span-1" delay={0.1}>
                    <h4 className="mb-4 font-bold">Platform</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>
                            <a className="hover:text-white" href="#features">
                                Risk Calculation Engine
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#features">
                                Governance Workflow
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#modules">
                                Risk Profile & KRI
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#modules">
                                KPMR Digital Assessment
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#modules">
                                TKMI & Regulatory Report
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#modules">
                                Stress Test & AI Analyst
                            </a>
                        </li>
                    </ul>
                </Reveal>
                <Reveal className="col-span-1" delay={0.2}>
                    <h4 className="mb-4 font-bold">Resources</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>
                            <a className="hover:text-white" href="#">
                                Documentation
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#">
                                API Reference
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#">
                                Regulatory Updates
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#">
                                Blog & Insights
                            </a>
                        </li>
                        <li>
                            <a className="hover:text-white" href="#">
                                Help & Support
                            </a>
                        </li>
                    </ul>
                </Reveal>
                <Reveal className="col-span-1" delay={0.3}>
                    <h4 className="mb-4 font-bold">Subscribe to Updates</h4>
                    <div className="flex overflow-hidden rounded-full border border-gray-700 bg-gray-800 p-1">
                        <input
                            className="w-full border-none bg-transparent px-4 text-sm text-white focus:ring-0"
                            placeholder="Your e-mail"
                            type="email"
                        />
                        <button
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-lime p-2 text-brand-charcoal hover:bg-brand-lime/90"
                            type="button"
                        >
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                    <div className="mt-6 flex space-x-4 text-gray-400">
                        <a className="hover:text-white" href="#">
                            <X className="h-5 w-5" />
                        </a>
                        <a className="hover:text-white" href="#">
                            <InstagramIcon className="h-5 w-5" />
                        </a>
                        <a className="hover:text-white" href="#">
                            <Shield className="h-5 w-5" />
                        </a>
                        <a className="hover:text-white" href="#">
                            <Gauge className="h-5 w-5" />
                        </a>
                    </div>
                </Reveal>
            </div>
            <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
                TKMI Digital · Enterprise Investment Manager Governance, Risk &
                Compliance
            </div>
        </footer>
    );
}
