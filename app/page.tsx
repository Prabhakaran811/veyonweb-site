import { pageMetadata, organization, website } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Hero from "@/components/home/Hero";
import FeaturedProjects from "@/components/home/Projects";
import { projectsVisible } from "@/lib/projects";
import WhyVeyon from "@/components/home/WhyVeyon";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import CTA from "@/components/home/CTA";
import AutomationScene from "@/components/home/AutomationScene";


export const metadata = pageMetadata("/", "VEYON Automation & IIoT | Industrial Automation Company in Coimbatore", "VEYON Automation & IIoT provides industrial automation, Industrial IoT (IIoT), PLC programming, SCADA, CNC machine monitoring and MES solutions in Coimbatore, Tamil Nadu.");

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, website] }} />
      <Hero showProjects={projectsVisible} />
      <Services />
      <AutomationScene />
      <WhyVeyon />
      <Stats />
      <Industries />
      {projectsVisible && <FeaturedProjects />}
      <CTA />
    </>
  );
}
