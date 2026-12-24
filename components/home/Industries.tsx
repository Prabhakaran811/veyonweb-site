import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/services";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Industries() {
  return (
    <section className="bg-background" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">Industries</p>
            <h2 id="industries-heading" className="mt-3 text-4xl font-semibold tracking-tight text-primary sm:text-5xl">Built around your industry.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-700">Automation and software shaped around the way each industry works.</p>
          </div>
          <Link href="/industries" className="inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-bold text-primary">View all industries <ArrowUpRight aria-hidden size={18} /></Link>
        </div>
        <div className="mt-9 grid overflow-hidden rounded-xl border border-primary/15 bg-white lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[260px] overflow-hidden bg-primary lg:min-h-full">
            <Image src="/images/backgrounds/manufacturing-floor.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-right" />
          </div>
          <div className="grid divide-y divide-primary/10">
            {industries.map(({ title, desc, icon: Icon }) => (
              <Link key={title} href={`/industries#${slug(title)}`} className="group flex items-start gap-4 px-5 py-5 text-primary hover:bg-background sm:px-7 sm:py-6">
                <Icon aria-hidden size={24} className="mt-1 shrink-0 text-secondary" />
                <div className="flex-1"><h3 className="text-lg font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-700">{desc}</p></div>
                <ArrowUpRight aria-hidden size={18} className="mt-1 shrink-0 text-secondary" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
