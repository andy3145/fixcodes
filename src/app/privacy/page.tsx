import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'FixCodeDB privacy policy covering website usage, advertising, affiliate links, and third-party services.',
    alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
    return (
        <main className="bg-slate-50 py-12 sm:py-16">
            <article className="surface-card mx-auto max-w-3xl px-6 py-8 sm:px-9 sm:py-10">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">Legal</p>
                <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] text-slate-950">Privacy Policy</h1>
                <p className="mt-3 text-sm text-slate-500">Last updated: December 9, 2026</p>

                <div className="mt-8 space-y-7 text-sm leading-7 text-slate-600">
                    <PolicySection title="Overview">
                        FixCodeDB provides appliance diagnostic and repair-reference content. This policy describes common data practices associated with operating the website and the third-party services used for analytics, advertising, and affiliate links.
                    </PolicySection>

                    <PolicySection title="Server and usage information">
                        Like most websites, hosting and analytics services may process technical information such as IP address, browser type, device information, referring page, requested URLs, and timestamps for security, performance, and aggregate usage measurement.
                    </PolicySection>

                    <PolicySection title="Advertising and Google AdSense cookies">
                        FixCodeDB uses third-party advertising partners, including Google AdSense, to display advertisements. Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user&apos;s prior visits to FixCodeDB or other websites on the internet. Users may opt out of personalized advertising by visiting{' '}
                        <a
                            href="https://myadcenter.google.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-emerald-700 underline hover:text-emerald-800"
                        >
                            Google My Ad Center
                        </a>{' '}
                        or{' '}
                        <a
                            href="https://www.aboutads.info/choices/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-emerald-700 underline hover:text-emerald-800"
                        >
                            www.aboutads.info
                        </a>
                        .
                    </PolicySection>

                    <PolicySection title="Photo lookup and AI image analysis">
                        If you choose to use photo lookup, the image you select is resized and re-encoded in your browser as a JPEG before upload. This normally removes embedded photo metadata such as GPS/EXIF data. The image is sent to FixCodeDB's server and then to OpenAI's API to read visible appliance details, such as an error code, brand, or model number. Do not upload photos containing faces, personal documents, addresses, or other private information.
                        {' '}FixCodeDB does not intentionally save uploaded photos to a permanent image library, display them publicly, or send the uploaded image or extracted label text to advertising partners. The image is processed to return the lookup result and is not retained by FixCodeDB after the request completes. We use the OpenAI Responses API with response storage disabled. OpenAI processes API inputs under its API data policies; standard abuse-monitoring and safety controls may still apply. API data is not used to train OpenAI models by default unless the API customer opts in. See{' '}
                        <a href="https://platform.openai.com/docs/guides/your-data" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline hover:text-emerald-800">OpenAI API data controls</a>.
                        {' '}Image recognition can be inaccurate. The results are informational suggestions, not a confirmed diagnosis or a substitute for manufacturer instructions or qualified repair service.
                    </PolicySection>

                    <PolicySection title="Affiliate links">
                        Some replacement-part links are affiliate links. If you follow one and make a qualifying purchase, FixCodeDB may receive a commission. Affiliate relationships do not change the price shown to you by the third-party seller.
                    </PolicySection>

                    <PolicySection title="Third-party websites">
                        FixCodeDB links to external websites that have their own privacy and data practices. We do not control those third-party websites.
                    </PolicySection>

                    <PolicySection title="Contact and policy changes">
                        This policy may be updated as the site or its services change. If you have questions about this policy or your data, please reach out via our{' '}
                        <a
                            href="/contact"
                            className="font-semibold text-emerald-700 underline hover:text-emerald-800"
                        >
                            Contact page
                        </a>
                        .
                    </PolicySection>
                </div>
            </article>
        </main>
    );
}

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section>
            <h2 className="text-lg font-black text-slate-950">{title}</h2>
            <p className="mt-2">{children}</p>
        </section>
    );
}
