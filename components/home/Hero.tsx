import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CircuitBoard, Cpu, Wifi } from "lucide-react";
import HeroBackgroundVideo from "@/components/ui/HeroBackgroundVideo";

const quickLinks = [
  { title: "PLC & SCADA", href: "/services/plc-automation", icon: Cpu },
  { title: "Industrial IoT", href: "/services/iiot-solutions", icon: Wifi },
  { title: "Control Panels", href: "/control-panels", icon: CircuitBoard },
];

export default function Hero({ showProjects }: { showProjects: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      <HeroBackgroundVideo src="/images/backgrounds/factory-robot.mp4" poster="/images/backgrounds/factory-robot.webp" />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pt-36 lg:px-8 lg:pt-40">
        <div className="flex min-h-[475px] max-w-3xl flex-col justify-center pb-8 lg:min-h-[490px]">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:text-sm">
            <span aria-hidden className="h-0.5 w-8 bg-accent" /> VEYON Automation &amp; IIoT
          </p>
          <h1 className="text-[clamp(2.75rem,6.2vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
            Industrial<br /> Automation &amp;<br /> <span className="text-accent">IIoT Solutions.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
            An industrial automation and Industrial IoT company in Coimbatore, Tamil Nadu. We engineer PLC, HMI, SCADA, control panels and connected manufacturing software.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="vey-button vey-button-accent">Request a Quote <ArrowUpRight aria-hidden size={19} /></Link>
            {showProjects && <Link href="/projects" className="vey-button vey-button-outline">View Projects <ArrowDownRight aria-hidden size={18} /></Link>}
          </div>
        </div>
        <nav className="grid overflow-hidden rounded-xl border border-white/20 bg-primary/80 backdrop-blur-sm sm:grid-cols-3" aria-label="Explore industrial solutions">
          {quickLinks.map(({ title, href, icon: Icon }) => (
            <Link key={title} href={href} className="group flex items-center justify-between gap-3 border-b border-white/15 px-5 py-4 font-semibold last:border-b-0 hover:bg-white/10 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:p-5">
              <span className="flex items-center gap-3"><Icon aria-hidden size={21} className="shrink-0 text-accent" />{title}</span>
              <ArrowUpRight aria-hidden size={18} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
