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
                        FixCodeDB provides appliance diagnostic and repair-reference content. This policy describes the information that may be processed when you use the website, including its hosting infrastructure, optional photo lookup, outbound affiliate links, and any advertising services enabled on the site.
                    </PolicySection>

                    <PolicySection title="Server and usage information">
                        The website's hosting, content-delivery, and security infrastructure may process technical information such as IP address, browser and device details, requested URLs, referring pages, timestamps, and diagnostic logs. This information is used to deliver the site, prevent abuse, maintain security, and troubleshoot service problems. The source code reviewed for this policy did not contain a separate third-party analytics tag.
                    </PolicySection>

                    <PolicySection title="Advertising and cookies">
                        The website source currently includes a Google AdSense publisher identifier and an ads.txt authorization entry, but the source reviewed for this policy does not include an AdSense ad-serving script. If advertising is enabled, Google and its advertising partners may use cookies, local storage, IP address, and other identifiers to deliver, measure, limit, and personalize ads, subject to user choices and applicable consent requirements. Visitors can review or change Google's ad personalization settings at{' '}
                        <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline hover:text-emerald-800">Google My Ad Center</a>.
                        {' '}If advertising is activated for visitors in the EEA, UK, or Switzerland, FixCodeDB must configure a Google-certified consent management platform that integrates with the IAB Transparency and Consent Framework when serving personalized ads. See{' '}
                        <a href="https://support.google.com/adsense/answer/13554116" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline hover:text-emerald-800">Google's publisher consent requirements</a>.
                        {' '}The presence of an ads.txt entry alone does not mean ads are currently being served.
                    </PolicySection>

                    <PolicySection title="Photo lookup and AI image analysis">
                        If you choose to use photo lookup, the image you select is resized and re-encoded in your browser as a JPEG before upload. This normally removes embedded photo metadata such as GPS/EXIF data. The image is sent to FixCodeDB's server and then to OpenAI's API to read visible appliance details, such as an error code, brand, or model number. Do not upload photos containing faces, personal documents, addresses, or other private information.
                        {' '}FixCodeDB does not intentionally save uploaded photos to a permanent image library, display them publicly, or send the uploaded image or extracted label text to advertising partners. The image is processed to return the lookup result and is not retained by FixCodeDB after the request completes. We use the OpenAI Responses API with response storage disabled. OpenAI processes API inputs under its API data policies; standard abuse-monitoring and safety controls may still apply. API data is not used to train OpenAI models by default unless the API customer opts in. See{' '}
                        <a href="https://platform.openai.com/docs/guides/your-data" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline hover:text-emerald-800">OpenAI API data controls</a>.
                        {' '}Image recognition can be inaccurate. The results are informational suggestions, not a confirmed diagnosis or a substitute for manufacturer instructions or qualified repair service.
                    </PolicySection>

                    <PolicySection title="Affiliate links">
                        Some replacement-part, equipment, and tool comparison links are affiliate links, including links through the eBay Partner Network. If you click an affiliate link and make a qualifying purchase, FixCodeDB may earn a commission at no additional cost to you. We identify affiliate links near the relevant link and provide a full explanation on our Affiliate Disclosure page. Search results and listings are supplied by the third-party marketplace; FixCodeDB does not guarantee listing availability, seller performance, or model compatibility.
                    </PolicySection>

                    <PolicySection title="Privacy choices and requests">
                        Depending on where you live, applicable privacy laws may give you rights to request access to, correction of, or deletion of certain personal information, or to object to or limit certain processing. To submit a privacy-related request, use the Contact page. We may need to verify your request and will respond as required by applicable law.
                    </PolicySection>

                    <PolicySection title="Third-party websites">
                        FixCodeDB links to external websites that have their own privacy and data practices. We do not control those third-party websites.
                    </PolicySection>

                    <PolicySection title="Contact and policy changes">
                        This policy may be updated when the site, its data practices, or applicable requirements change. If you have questions about this policy or your data, please reach out via our{' '}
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
