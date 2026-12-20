import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircuitBoard, Cpu, Factory, Gauge, MonitorCog, PlugZap, Workflow } from "lucide-react";
import CTA from "@/components/home/CTA";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, organizationId, pageMetadata, siteUrl } from "@/lib/seo";

const title = "Electrical Control Panels in Coimbatore | VEYON Automation & IIoT";
const description = "VEYON engineers electrical control panels in Coimbatore for PLC and HMI systems, machine automation, process control and industrial electrical integration.";
const path = "/control-panels";
const panelImage = "/images/control-panels/industrial-control-cabinet.webp";

export const metadata = pageMetadata(path, title, description);

const panelTypes = [
  {
    icon: Cpu,
    title: "PLC & HMI Control Panels",
    text: "Controller-based panels with operator interfaces for machine sequences, status indication and alarm handling.",
    details: ["PLC input/output integration", "HMI development", "Machine control logic"],
  },
  {
    icon: Factory,
    title: "Machine Automation Panels",
    text: "Electrical control tailored to individual machines, production equipment and automated stations.",
    details: ["Operating modes", "Sensor and actuator integration", "Equipment interlocking"],
  },
  {
    icon: Gauge,
    title: "Process Control Panels",
    text: "Control and supervisory solutions for industrial processes that need coordinated equipment operation.",
    details: ["Process sequence development", "Temperature controller integration", "SCADA connectivity"],
  },
  {
    icon: PlugZap,
    title: "Motor & Actuator Control Panels",
    text: "Panel engineering for motors, actuators and field devices, based on the machine and its electrical requirements.",
    details: ["Motor and actuator control", "Field wiring integration", "Control circuit design"],
  },
];

const stages = [
  { icon: CircuitBoard, title: "Design", text: "Understand your machine, electrical drawings, available inputs and outputs, and required operation." },
  { icon: MonitorCog, title: "Develop", text: "Define the panel layout, controls and operator interface around the equipment requirements." },
  { icon: Workflow, title: "Integrate", text: "Coordinate panel wiring, PLC programming, connected field devices and software interfaces." },
  { icon: Gauge, title: "Test & commission", text: "Check the specified control functions and agree on the site commissioning scope." },
];

export default function ControlPanelsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Control Panels", path }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Electrical Control Panel Engineering", description, url: siteUrl + path, provider: { "@id": organizationId }, areaServed: { "@type": "AdministrativeArea", name: "Tamil Nadu" } }} />

      <section className="relative overflow-hidden bg-primary text-white">
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm text-white/80">
            <Link href="/" className="hover:text-accent focus-visible:outline-2">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Control Panels</span>
          </nav>

          <div className="mt-8 grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm"><span aria-hidden="true" className="h-0.5 w-8 bg-accent" />Electrical engineering</p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Industrial <span className="text-accent">Control Panels</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">Electrical control panel design and development in Coimbatore, with PLC programming, HMI integration and field wiring engineered around your machine and process requirements.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-primary transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4">
                  Request a quote <ArrowRight aria-hidden="true" size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a href="#panel-solutions" className="rounded-md border border-white/40 px-6 py-3 font-semibold text-white hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4">Explore panel solutions</a>
              </div>
            </div>

            <figure className="min-w-0">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/20 bg-secondary">
                <Image src={panelImage} alt="Illustrative industrial electrical cabinet with PLC modules, terminal blocks and an operator HMI" fill sizes="(min-width: 1280px) 650px, (min-width: 1024px) 52vw, 100vw" preload className="object-cover" />
              </div>
              <figcaption className="mt-2 text-right text-xs text-white/70">Illustrative control panel concept</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="panel-solutions" className="scroll-mt-24 bg-white" aria-labelledby="panel-solutions-heading">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-4 border-b border-primary/15 pb-7 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <h2 id="panel-solutions-heading" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Control panel solutions</h2>
            <p className="max-w-xl text-base leading-relaxed text-slate-700">The panel configuration, components and interfaces depend on your machine, process and electrical specifications.</p>
          </div>
          <div className="grid gap-5 pt-7 md:grid-cols-2">
            {panelTypes.map(({ icon: Icon, title, text, details }) => (
              <article key={title} className="group flex h-full flex-col rounded-xl border border-primary/15 bg-background p-6 shadow-sm transition hover:border-secondary sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-accent"><Icon aria-hidden="true" size={25} strokeWidth={1.8} /></span>
                  <h3 className="text-xl font-bold text-primary sm:text-2xl">{title}</h3>
                </div>
                <p className="mt-4 leading-relaxed text-slate-700">{text}</p>
                <ul className="mt-5 space-y-2 border-t border-primary/10 pt-4 text-sm text-slate-700">
                  {details.map((item) => <li key={item} className="flex items-center gap-2"><span aria-hidden="true" className="size-1.5 shrink-0 bg-secondary" />{item}</li>)}
                </ul>
                <Link href="/contact" className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 focus-visible:outline-2">Discuss requirements <ArrowUpRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-white" aria-labelledby="engineering-process">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 id="engineering-process" className="text-3xl font-bold tracking-tight sm:text-4xl">From panel design to commissioning</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map(({ icon: Icon, title, text }) => (
              <article key={title} className="bg-primary p-6">
                <Icon aria-hidden="true" size={27} className="text-accent" />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8" aria-labelledby="related-panel-services">
        <h2 id="related-panel-services" className="text-2xl font-bold text-primary sm:text-3xl">Connect your control panel to your production systems</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link href="/services/plc-automation" className="flex items-center justify-between gap-4 rounded-lg border border-primary/15 bg-white p-5 font-semibold text-primary hover:border-secondary focus-visible:outline-2">PLC programming, HMI & SCADA <ArrowRight aria-hidden="true" size={18} className="shrink-0" /></Link>
          <Link href="/services/iiot-solutions" className="flex items-center justify-between gap-4 rounded-lg border border-primary/15 bg-white p-5 font-semibold text-primary hover:border-secondary focus-visible:outline-2">Industrial IoT & machine data <ArrowRight aria-hidden="true" size={18} className="shrink-0" /></Link>
        </div>
      </section>

      <CTA title="Need a control panel for your machine or plant?" text="Share your electrical drawings, controller details, machine specifications and required operating sequence with our engineering team." showProjectsLink={false} showPhone />
    </>
  );
}
