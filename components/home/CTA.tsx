import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { company } from "@/data/company";
import { projectsVisible } from "@/lib/projects";
import IndustrialBackdrop from "@/components/ui/IndustrialBackdrop";

export default function CTA({
  title = "Planning an automation project?",
  text = "Tell us what is slowing your plant or business down. Our engineers will help you find the right solution.",
  showProjectsLink = projectsVisible,
  showPhone = false,
}: { title?: string; text?: string; showProjectsLink?: boolean; showPhone?: boolean } = {}) {
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-2xl bg-primary text-white">
        <IndustrialBackdrop scene="engineering" preload={false} />
        <div className="relative grid gap-7 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.4fr_0.6fr] lg:items-center lg:px-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Talk to our engineers</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">{title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/90">{text}</p>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row lg:flex-col lg:items-end">
            <Link href="/contact" className="vey-button vey-button-accent lg:min-w-48">Request a Quote <ArrowUpRight aria-hidden size={18} /></Link>
            {showProjectsLink && <Link href="/projects" className="vey-button vey-button-outline lg:min-w-48">View Our Projects</Link>}
            {showPhone && company.phone && <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="vey-button vey-button-outline"><Phone aria-hidden size={17} /> {company.phone}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
