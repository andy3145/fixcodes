import Link from 'next/link';

export default function SiteFooter() {
    return (
        <footer className="border-t border-slate-800 bg-[#0b1729] text-slate-300">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.45fr_1fr_1fr_1fr] lg:px-8">
                <div>
                    <Link href="/" className="inline-flex items-center gap-3 text-xl font-black tracking-tight text-white">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-base text-slate-950">F</span>
                        <span>FixCode<span className="text-emerald-400">DB</span></span>
                    </Link>
                    <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                        Understand appliance error codes, troubleshoot common problems, and make more informed repair decisions.
                    </p>
                    <Link href="/#diagnostic-search" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-300 transition-colors hover:text-white">
                        Search the diagnostic library <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div>
                    <p className="footer-heading">Find a guide</p>
                    <div className="footer-links">
                        <Link href="/#diagnostic-search">Search error codes</Link>
                        <Link href="/#browse-appliances">Browse appliances</Link>
                        <Link href="/#browse-brands">Browse brands</Link>
                        <Link href="/#common-problems">Troubleshoot by symptom</Link>
                        <Link href="/guides">All repair guides</Link>
                        <Link href="/model-number">Find a model number</Link>
                    </div>
                </div>

                <div>
                    <p className="footer-heading">Helpful information</p>
                    <div className="footer-links">
                        <Link href="/safety">Repair safety</Link>
                        <Link href="/about">About FixCodeDB</Link>
                        <Link href="/contact">Contact</Link>
                        <Link href="/privacy">Privacy policy</Link>
                        <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
                        <Link href="/terms">Terms of use</Link>
                    </div>
                </div>

                <div>
                    <p className="footer-heading">Repair safely</p>
                    <p className="text-sm leading-7 text-slate-400">
                        Disconnect power before opening panels. Gas, refrigerant, and live high-voltage work should be handled by qualified professionals.
                    </p>
                    <Link href="/safety" className="mt-3 inline-flex text-xs font-extrabold text-emerald-300 hover:text-white">Read safety guidance →</Link>
                </div>
            </div>

            <div className="border-t border-slate-800/90">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                    <p>© {new Date().getFullYear()} FixCodeDB. All rights reserved.</p>
                    <p>Independent diagnostic reference. Not affiliated with appliance manufacturers.</p>
                </div>
            </div>
        </footer>
    );
}
