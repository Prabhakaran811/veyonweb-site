import { pageMetadata } from "@/lib/seo";
import AboutHero from "@/app/about/AboutHero";
import Story from "@/app/about/Story";
import Values from "@/app/about/Values";
import Process from "@/app/about/Process";
import Stats from "@/components/home/Stats";
import CTA from "@/components/home/CTA";

export const metadata = pageMetadata("/about", "About VEYON Automation & IIoT | Coimbatore", "Meet VEYON Automation & IIoT, a Coimbatore industrial automation and software company serving manufacturing industries across Tamil Nadu.");

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Stats />
      <Values />
      <Process />
      <CTA />
    </>
  );
}