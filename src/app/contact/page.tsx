import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Get in touch with the FixCodeDB team for feedback, guide corrections, or general inquiries.',
    alternates: { canonical: '/contact' },
};

export default function ContactPage() {
    return (
        <main className="bg-slate-50 py-12 sm:py-16">
            <article className="surface-card mx-auto max-w-3xl px-6 py-8 sm:px-9 sm:py-10">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">Support</p>
                <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] text-slate-950">Contact Us</h1>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                    Have questions about an appliance error code, spotted a correction needed in a diagnostic step, or have a general inquiry about FixCodeDB? Reach out directly by email.
                </p>

                <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
                    <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                        <h2 className="text-base font-black text-slate-950">Email Support</h2>
                        <p className="mt-1">
                            You can reach our team directly at:{' '}
                            <a
                                href="mailto:rgstcg1@gmail.com"
                                className="font-semibold text-emerald-700 underline hover:text-emerald-800"
                            >
                                rgstcg1@gmail.com
                            </a>
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            We typically review feedback and guide update requests within 24 to 48 hours.
                        </p>
                    </section>
                </div>
            </article>
        </main>
    );
}
