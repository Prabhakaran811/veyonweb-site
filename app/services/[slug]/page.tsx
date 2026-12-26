import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { servicePages } from "@/data/service-pages";
import { serviceDetails } from "@/data/service-details";
import { breadcrumbs, organizationId, pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

async function findService(params: Props["params"]) {
  const { slug } = await params;
  const service = servicePages.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props) {
  const service = await findService(params);
  return pageMetadata("/services/" + service.slug, service.title, service.description);
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  const detail = Object.values(serviceDetails).find(({ id }) => id === service.anchor);
  const path = "/services/" + service.slug;
  const related = servicePages.filter(({ slug }) => service.related.some((entry) => entry === slug));

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.name, path }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: service.name, description: service.description, url: siteUrl + path, provider: { "@id": organizationId }, areaServed: { "@type": "AdministrativeArea", name: "Tamil Nadu" } }} />
      <PageHero animateBackground={service.slug === "iiot-solutions"} background={service.slug === "cnc-machine-monitoring" ? "factory" : "connected"} crumb={service.name} parent={{ href: "/services", label: "Services" }} title={service.name} text={service.introduction} />
      <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
          <section aria-labelledby="engineering" className="space-y-7">
            <h2 id="engineering" className="text-3xl font-bold text-primary">How we can help</h2>
            {service.sections.map(({ title, text }) => (
              <section key={title} className="border-b border-primary/15 pb-6">
                <h3 className="text-xl font-semibold text-primary">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-700">{text}</p>
              </section>
            ))}
          </section>
          <aside className="rounded-2xl border border-primary/15 bg-white p-6">
            <h2 className="text-xl font-bold text-primary">Engineering scope</h2>
            <ul className="mt-4 space-y-3">
              {detail?.bullets.map((item) => <li key={item} className="flex gap-3 text-slate-700"><Check aria-hidden className="mt-0.5 shrink-0 text-secondary" size={18} />{item}</li>)}
            </ul>
            <Link href="/industries" className="mt-6 inline-block font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4">Industries we serve</Link>
          </aside>
        </div>
        <section className="mt-12 border-t border-primary/15 pt-8" aria-labelledby="related-services">
          <h2 id="related-services" className="text-2xl font-bold text-primary">Related industrial services</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <li key={item.slug}><Link className="flex h-full items-center justify-between gap-3 rounded-lg border border-primary/15 bg-white p-4 font-semibold text-primary hover:border-secondary focus-visible:outline-2" href={"/services/" + item.slug}>{item.name}<ArrowRight aria-hidden className="shrink-0" size={18} /></Link></li>)}
          </ul>
        </section>
        <section className="mt-12 rounded-2xl bg-primary p-7 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Discuss your project with VEYON</h2>
          <p className="mt-3 max-w-3xl text-white/85">{service.enquiry}</p>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-semibold text-primary">Request a quote <ArrowRight aria-hidden size={18} /></Link>
        </section>
      </article>
    </>
  );
}
