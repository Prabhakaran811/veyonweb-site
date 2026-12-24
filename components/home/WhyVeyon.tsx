import Link from "next/link";
import { ArrowUpRight, Check, Cpu, Gauge, Wifi } from "lucide-react";

const focus = [
  { title: "PLC", text: "Machine control and operator interfaces", href: "/services/plc-automation", icon: Cpu },
  { title: "SCADA", text: "Plant supervision, alarms and reporting", href: "/services/plc-automation", icon: Gauge },
  { title: "IIoT", text: "Connected equipment and live machine data", href: "/services/iiot-solutions", icon: Wifi },
];

const outcomes = [
  "Understand machine stoppages with live monitoring and downtime analysis.",
  "Turn shop-floor production records into searchable data and MES reports.",
  "Connect machines, PLCs and business software through industrial integration.",
  "Engineer software and automation around the way your plant operates.",
];

export default function WhyVeyon() {
  return (
    <section className="bg-white text-primary" aria-labelledby="why-veyon">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">Why VEYON</p>
          <h2 id="why-veyon" className="mt-3 max-w-lg text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">Engineering around your actual process.</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-700">We start with the problem on your shop floor, then design and integrate the controls and software that address your requirements.</p>
          <ul className="mt-7 space-y-4 border-t border-primary/15 pt-6">
            {outcomes.map((text) => <li key={text} className="flex items-start gap-3 leading-relaxed text-slate-700"><Check aria-hidden size={18} className="mt-1 shrink-0 text-secondary" />{text}</li>)}
          </ul>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-bold">Talk to our engineers <ArrowUpRight aria-hidden size={18} /></Link>
        </div>
        <div className="self-center overflow-hidden rounded-xl bg-primary text-white">
          <div className="border-b border-white/20 px-6 py-6 sm:px-8">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Control. Supervise. Connect.</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">One engineering team across PLC, SCADA and IIoT.</p>
          </div>
          {focus.map(({ title, text, href, icon: Icon }) => (
            <Link key={title} href={href} className="group flex items-center gap-4 border-b border-white/15 px-6 py-5 last:border-0 hover:bg-white/10 sm:px-8">
              <Icon aria-hidden size={27} className="shrink-0 text-accent" />
              <div className="min-w-0 flex-1"><h4 className="text-lg font-bold">{title}</h4><p className="mt-1 text-sm text-white/80">{text}</p></div>
              <ArrowUpRight aria-hidden size={20} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
