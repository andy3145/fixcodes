import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Use',
    description: 'Terms governing use of FixCodeDB appliance diagnostic references, repair guides, photo lookup, and external links.',
    alternates: { canonical: '/terms' },
};

export default function TermsPage() {
    return (
        <main className="bg-slate-50 py-12 sm:py-16">
            <article className="surface-card mx-auto max-w-3xl px-6 py-8 sm:px-9 sm:py-10">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">Legal</p>
                <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] text-slate-950">Terms of Use</h1>
                <p className="mt-3 text-sm text-slate-500">Last updated: December 9, 2026</p>
                <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Informational use only</h2>
                        <p className="mt-2">FixCodeDB provides general educational and troubleshooting information. It is not a manufacturer, authorized service provider, licensed repair service, or substitute for the owner’s manual, model-specific service documentation, or advice from a qualified technician. We do not establish a technician-customer relationship.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Accuracy and model differences</h2>
                        <p className="mt-2">Error-code meanings, diagnostic procedures, and replacement parts can vary by exact model, serial range, market, and production revision. Content may be incomplete or become outdated. Verify important information against the documentation for your exact appliance. Photo lookup and other automated features may misread information and must not be treated as a confirmed diagnosis.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Safety</h2>
                        <p className="mt-2">Appliance repair can involve electric shock, fire, gas, carbon monoxide, refrigerant, hot surfaces, sharp edges, and moving parts. Do not perform work beyond your training. Never bypass safety devices. Live electrical testing, gas or combustion service, and sealed refrigerant-system work should be performed only by appropriately qualified people. Read our <a href="/safety" className="font-semibold text-emerald-700 underline">Repair Safety guidance</a>.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">External links and affiliate relationships</h2>
                        <p className="mt-2">The site may link to manufacturers, marketplaces, and other third-party services. We do not control their content, availability, transactions, privacy practices, or seller performance. Some marketplace links are affiliate links; see our <a href="/affiliate-disclosure" className="font-semibold text-emerald-700 underline">Affiliate Disclosure</a>. You are responsible for checking the seller, listing, price, return terms, and exact model fit before purchasing.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Acceptable use</h2>
                        <p className="mt-2">Do not use the website to interfere with its operation, attempt unauthorized access, submit malicious files or code, scrape the service in a way that disrupts it, or misuse its forms and automated features.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">No warranties; limitation of responsibility</h2>
                        <p className="mt-2">To the extent permitted by applicable law, the website and its content are provided “as is” and “as available,” without warranties of completeness, accuracy, fitness for a particular purpose, or uninterrupted availability. To the extent permitted by law, FixCodeDB is not responsible for losses, damage, injury, or costs arising from reliance on website content, repair work, purchases from third parties, or service interruptions. Nothing in these terms excludes rights or liability that cannot legally be excluded.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Changes and contact</h2>
                        <p className="mt-2">We may update these terms as the website changes. Continued use after an update means you are using the site under the updated terms to the extent permitted by law. Questions can be sent through our <a href="/contact" className="font-semibold text-emerald-700 underline">Contact page</a>.</p>
                    </section>
                </div>
            </article>
        </main>
    );
}
