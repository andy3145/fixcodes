import type { Metadata } from 'next';
import Link from 'next/link';
import { equipmentGuides } from '@/lib/equipment-catalog';

export const metadata: Metadata = {
  title: 'Appliance & Home Equipment Troubleshooting Directory',
  description: 'Browse practical troubleshooting hubs for freezers, ice makers, cooktops, water heaters, sump pumps, garage door openers, vacuums, air quality equipment, and more.',
  alternates: { canonical: '/equipment' },
};

export default function EquipmentDirectoryPage() {
  const groups = Array.from(new Set(equipmentGuides.map((item) => item.group)));
  return <main className="bg-[#f7f9fc]">
    <section className="hub-hero"><div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300"><Link href="/" className="hover:text-emerald-300">Home</Link><span className="mx-2">/</span><span className="font-bold text-white">Equipment directory</span></nav>
      <p className="mt-7 text-xs font-black uppercase tracking-[.16em] text-emerald-300">Beyond error codes</p>
      <h1 className="mt-2 max-w-4xl text-4xl font-black tracking-[-.045em] text-white sm:text-5xl">Troubleshooting for more of the equipment in your home.</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Browse appliance and home-equipment guides by category. Each hub starts with observable symptoms, safe first checks, common causes, and clear stop points for work that needs a qualified technician.</p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-200"><span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">{equipmentGuides.length} equipment guides</span><span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Safety-first checks</span><span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Independent reference</span></div>
    </div></section>
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {groups.map((group) => <section key={group}>
        <div className="flex items-end justify-between gap-3"><div><p className="section-kicker">Browse by category</p><h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{group}</h2></div><span className="text-xs font-bold text-slate-400">{equipmentGuides.filter((item) => item.group === group).length} guides</span></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {equipmentGuides.filter((item) => item.group === group).map((item) => <Link key={item.slug} href={`/equipment/${item.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg">
            <span className="text-[10px] font-black uppercase tracking-[.14em] text-emerald-700">Troubleshooting hub</span><h3 className="mt-2 text-lg font-black text-slate-950 group-hover:text-emerald-800">{item.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p><span className="mt-4 inline-flex text-xs font-extrabold text-emerald-700">Explore guide →</span>
          </Link>)}
        </div>
      </section>)}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6"><h2 className="text-xl font-black text-slate-950">Need a tool for a safe inspection?</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Browse tool explainers covering what each instrument does, what features matter, and what it cannot safely prove.</p><Link href="/tools" className="mt-4 inline-flex rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-emerald-700">Explore repair tools →</Link></section>
    </div>
  </main>;
}
