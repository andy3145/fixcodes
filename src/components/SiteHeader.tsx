import Link from 'next/link';

export default function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-[0_2px_14px_rgba(15,23,42,0.035)] backdrop-blur-xl">
            <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="FixCodeDB home">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-gradient-to-br from-orange-500 to-orange-700 text-lg font-black text-white shadow-lg shadow-orange-900/20 transition-transform group-hover:-rotate-3 group-hover:scale-105">
                        F
                    </span>
                    <span className="leading-none">
                        <span className="block text-[1.28rem] font-black tracking-[-0.055em] text-slate-950">FixCode<span className="text-orange-700">DB</span></span>
                        <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[.2em] text-slate-400">Appliance diagnostics</span>
                    </span>
                </Link>

                <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
                    <Link href="/#diagnostic-search" className="nav-link">Search codes</Link>
                    <Link href="/#browse-appliances" className="nav-link">Appliances</Link>
                    <Link href="/#browse-brands" className="nav-link">Brands</Link>
                    <Link href="/#common-problems" className="nav-link">Symptoms</Link>
                    <Link href="/guides" className="nav-link">Repair guides</Link>
                    <Link href="/equipment" className="nav-link">Equipment</Link>
                    <Link href="/tools" className="nav-link">Tools</Link>
                    <Link href="/model-number" className="nav-link">Model lookup</Link>
                    <Link href="/about" className="nav-link">About</Link>
                </nav>

                <div className="flex shrink-0 items-center gap-2">
                    <Link href="/#diagnostic-search" className="hidden items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md sm:inline-flex">
                        Find a repair guide <span aria-hidden="true">↗</span>
                    </Link>
                    <details className="group relative z-50 lg:hidden">
                        <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-emerald-200 hover:bg-emerald-50 [&::-webkit-details-marker]:hidden" aria-label="Open navigation menu">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                                <path d="M4 7h16M4 12h16M4 17h16" />
                            </svg>
                        </summary>
                        <div className="absolute right-0 top-12 max-h-[min(70vh,32rem)] w-[min(18rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-950/15">
                            <MobileLink href="/#diagnostic-search" strong>Search error codes</MobileLink>
                            <MobileLink href="/#browse-appliances">Browse appliances</MobileLink>
                            <MobileLink href="/#browse-brands">Browse brands</MobileLink>
                            <MobileLink href="/#common-problems">Troubleshoot by symptom</MobileLink>
                            <MobileLink href="/guides">Repair guide library</MobileLink>
                            <MobileLink href="/equipment">Equipment directory</MobileLink>
                            <MobileLink href="/tools">Repair tools</MobileLink>
                            <MobileLink href="/model-number">Find model number</MobileLink>
                            <MobileLink href="/safety">Repair safety</MobileLink>
                            <MobileLink href="/about">About FixCodeDB</MobileLink>
                        </div>
                    </details>
                </div>
            </div>
        </header>
    );
}

function MobileLink({ href, children, strong = false }: { href: string; children: string; strong?: boolean }) {
    return (
        <Link href={href} className={`block rounded-xl px-3.5 py-3 text-sm transition-colors ${
            strong ? 'bg-orange-50 font-extrabold text-orange-900 hover:bg-orange-100' : 'font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-950'
        }`}>
            {children}
        </Link>
    );
}
