import Link from "next/link";
import IndustrialBackdrop, { type IndustrialBackground } from "@/components/ui/IndustrialBackdrop";

type PageHeroProps = {
  crumb: string;
  title: string;
  accent?: string;
  text: string;
  background?: IndustrialBackground;
  animateBackground?: boolean;
  parent?: { href: string; label: string };
};

export default function PageHero({ crumb, title, accent, text, parent, background = "connected", animateBackground = false }: PageHeroProps) {
  return (
    <section className={`relative isolate overflow-hidden bg-primary text-white ${animateBackground ? "vey-hero-pan" : ""}`}>
      <IndustrialBackdrop scene={background} />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span aria-hidden>/</span>
          {parent && <><Link href={parent.href} className="hover:text-accent">{parent.label}</Link><span aria-hidden>/</span></>}
          <span aria-current="page" className="text-white">{crumb}</span>
        </nav>
        <div className="mt-9 max-w-3xl border-l-2 border-accent pl-5 sm:mt-12 sm:pl-7">
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[4.5rem]">
            {title} {accent && <span className="text-accent">{accent}</span>}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{text}</p>
        </div>
      </div>
    </section>
  );
}
