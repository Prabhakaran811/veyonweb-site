import Link from "next/link";
import { servicePages } from "@/data/service-pages";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import ServiceExplorer from "@/components/services/ServiceRow";
import CTA from "@/components/home/CTA";

export const metadata = pageMetadata("/services", "Industrial Automation & IIoT Services | VEYON Coimbatore", "Explore PLC programming, HMI and SCADA, electrical panels, Industrial IoT, CNC machine monitoring, MES and industrial software services in Coimbatore.");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Industrial automation and"
        accent="IIoT services."
        text="PLC, SCADA, connected machines and industrial software for manufacturing industries in Coimbatore and across Tamil Nadu."
      />
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <ServiceExplorer />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8" aria-labelledby="industrial-services">
        <h2 id="industrial-services" className="text-3xl font-bold text-primary">Explore our industrial engineering services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-primary/15 bg-white p-6">
            <h3 className="text-xl font-semibold"><Link href="/control-panels" className="text-primary underline decoration-accent decoration-2 underline-offset-4">Electrical Control Panels</Link></h3>
            <p className="mt-3 leading-relaxed text-slate-700">Panel design, PLC and HMI integration, machine control and electrical field wiring for industrial equipment.</p>
          </article>
          {servicePages.map((service) => (
            <article key={service.slug} className="rounded-xl border border-primary/15 bg-white p-6">
              <h3 className="text-xl font-semibold"><Link href={"/services/" + service.slug} className="text-primary underline decoration-accent decoration-2 underline-offset-4">{service.name}</Link></h3>
              <p className="mt-3 leading-relaxed text-slate-700">{service.description}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}