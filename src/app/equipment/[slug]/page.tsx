import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { equipmentGuides, getEquipmentGuide } from '@/lib/equipment-catalog';
import { toolGuides } from '@/lib/tool-catalog';

const SITE_URL = 'https://www.fixcodedb.com';
export function generateStaticParams() { return equipmentGuides.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const item = getEquipmentGuide(slug);
  if (!item) return { title: 'Equipment guide not found', robots: { index: false, follow: true } };
  return { title: item.title, description: item.summary, alternates: { canonical: `/equipment/${item.slug}` }, openGraph: { type: 'article', title: item.title, description: item.summary, url: `${SITE_URL}/equipment/${item.slug}`, siteName: 'FixCodeDB' } };
}
export default async function EquipmentGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = getEquipmentGuide(slug); if (!item) notFound();
  const relatedTools = item.tools.map((slug) => toolGuides.find((tool) => tool.slug === slug)).filter((tool): tool is (typeof toolGuides)[number] => Boolean(tool));
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: item.title, description: item.summary, mainEntityOfPage: `${SITE_URL}/equipment/${item.slug}`, author: { '@type': 'Organization', name: 'FixCodeDB', url: `${SITE_URL}/about` }, publisher: { '@type': 'Organization', name: 'FixCodeDB', url: SITE_URL }, about: [item.name, ...item.commonProblems] };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Equipment', item: `${SITE_URL}/equipment` }, { '@type': 'ListItem', position: 3, name: item.name, item: `${SITE_URL}/equipment/${item.slug}` }] };
  return <main className="bg-[#f7f9fc]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <section className="hub-hero"><div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300"><Link href="/" className="hover:text-emerald-300">Home</Link><span className="mx-2">/</span><Link href="/equipment" className="hover:text-emerald-300">Equipment</Link><span className="mx-2">/</span><span className="font-bold text-white">{item.name}</span></nav>
      <p className="mt-7 text-xs font-black uppercase tracking-[.16em] text-emerald-300">{item.group} · Independent guide</p><h1 className="mt-2 max-w-4xl text-3xl font-black tracking-[-.045em] text-white sm:text-5xl">{item.title}</h1><p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{item.summary}</p>
    </div></section>
    <div className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
      <section className="surface-card p-6"><p className="section-kicker">Understand the system</p><h2 className="mt-2 text-2xl font-black text-slate-950">How it works</h2><p className="mt-3 text-sm leading-7 text-slate-600">{item.overview}</p></section>
      <section className="surface-card p-6"><p className="section-kicker">Start with the symptom</p><h2 className="mt-2 text-2xl font-black text-slate-950">Common problems</h2><ul className="mt-4 grid gap-2 sm:grid-cols-2">{item.commonProblems.map((problem) => <li key={problem} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">{problem}</li>)}</ul></section>
      <section className="surface-card p-6"><p className="section-kicker">Safe first checks</p><h2 className="mt-2 text-2xl font-black text-slate-950">Work through these observations</h2><div className="mt-5 space-y-4">{item.checks.map((check,index) => <div key={check.title} className="rounded-xl border border-slate-200 p-4"><div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-black text-emerald-800">{String(index+1).padStart(2,'0')}</span><div><h3 className="font-extrabold text-slate-950">{check.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{check.detail}</p><p className="mt-2 text-sm leading-6 text-emerald-800"><strong>What it tells you:</strong> {check.result}</p></div></div></div>)}</div></section>
      <section className="surface-card p-6"><h2 className="text-xl font-black text-slate-950">Common causes to keep in mind</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">{item.commonProblems.map((problem) => <li key={problem}>{problem}</li>)}</ul></section>
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6"><h2 className="text-lg font-black text-amber-950">When to stop and get help</h2><p className="mt-2 text-sm leading-7 text-amber-950/80">{item.stopWhen}</p></section>
      {relatedTools.length > 0 && <section className="surface-card p-6"><p className="section-kicker">Inspection equipment</p><h2 className="mt-2 text-2xl font-black text-slate-950">Tools that may help with basic checks</h2><p className="mt-2 text-sm leading-6 text-slate-600">A tool does not make an unsafe procedure safe. Read the limits and instructions before using any test equipment.</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{relatedTools.map((tool) => <Link key={tool.slug} href={`/tools/${tool.slug}`} className="rounded-xl border border-slate-200 p-4 hover:border-emerald-300"><h3 className="font-extrabold text-slate-900">{tool.name}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{tool.summary}</p><span className="mt-3 inline-block text-xs font-extrabold text-emerald-700">Tool guide →</span></Link>)}</div></section>}
      <section className="surface-card p-6"><h2 className="text-xl font-black text-slate-950">Frequently asked questions</h2><div className="mt-4 space-y-4">{item.faqs.map((faq) => <div key={faq.question}><h3 className="font-extrabold text-slate-900">{faq.question}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{faq.answer}</p></div>)}</div></section>
      <div className="flex flex-wrap gap-3"><Link href="/equipment" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-700 hover:border-emerald-300">All equipment</Link><Link href="/tools" className="rounded-xl bg-slate-950 px-4 py-3 text-sm font-extrabold text-white hover:bg-emerald-700">Browse repair tools</Link></div>
      <p className="text-xs leading-5 text-slate-500">FixCodeDB is an independent informational resource, not a manufacturer or service provider. Always confirm procedures in the exact model's owner or service documentation.</p>
    </div>
  </main>;
}
