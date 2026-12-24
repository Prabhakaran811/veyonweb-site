import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CircuitBoard } from "lucide-react";
import { serviceGroups } from "@/data/services";
import { servicePageHref } from "@/data/service-pages";

const images: Record<string, string> = {
  "industrial-iot": "/images/backgrounds/connected-controls.webp",
  "plc-automation": "/images/backgrounds/engineering-workbench.webp",
};

const industrial = serviceGroups.find(({ id }) => id === "industrial")!;

const solutions = industrial.items.map((service) => {
  const anchor = service.href.split("#")[1];
  return { ...service, href: servicePageHref(anchor), image: images[anchor] };
});

const featured = [
  solutions.find(({ href }) => href === "/services/plc-automation")!,
  solutions.find(({ href }) => href === "/services/iiot-solutions")!,
  {
    href: "/control-panels",
    title: "Electrical Control Panels",
    desc: "Panel design, machine control and industrial electrical integration.",
    icon: CircuitBoard,
    image: "/images/control-panels/industrial-control-cabinet.webp",
  },
];
const supporting = solutions.filter(({ href }) => !featured.some((item) => item.href === href));

export default function Services() {
  return (
    <section id="industrial" className="scroll-mt-24 bg-background text-primary" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">What we do</p>
            <h2 id="services-heading" className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">Automation solutions<br className="hidden sm:block" /> for your shop floor.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-700">From control panels to connected manufacturing software, explore the engineering services behind your next project.</p>
          </div>
          <Link href="/services" className="inline-flex w-fit items-center gap-2 border-b-2 border-accent pb-1 font-bold">All services <ArrowUpRight aria-hidden size={18} /></Link>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {featured.map(({ href, title, desc, image }) => (
            <Link key={href} href={href} className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/15 bg-white transition hover:border-secondary hover:shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden bg-primary">
                <Image src={image!} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 33vw, 100vw" className="object-cover object-right transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{desc}</p>
                <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-bold text-secondary">Explore solution <ArrowUpRight aria-hidden size={19} /></span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-primary/15 bg-primary/15 md:grid-cols-3">
          {supporting.map(({ title, desc, href, icon: Icon }) => (
            <Link key={href} href={href} className="group flex items-start gap-4 bg-white p-5 text-primary transition hover:bg-background sm:p-6">
              <Icon aria-hidden size={25} className="mt-1 shrink-0 text-secondary" />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{desc}</p>
              </div>
              <ArrowUpRight aria-hidden size={17} className="mt-1 shrink-0 text-secondary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
