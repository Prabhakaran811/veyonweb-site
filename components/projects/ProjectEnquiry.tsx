import { company } from "@/data/company";
import { ProjectLink } from "./Portfolio";


export default function ProjectEnquiry({ title, text }: { title: string; text: string }) {
  return (
    <section className="vp-enquiry">
      <div className="vp-wrap">
        <h2 className="vp-reveal">{title}</h2>
        <p className="vp-reveal">{text}</p>
        <div className="vp-enquiryLinks">
          <ProjectLink href="/contact" className="vp-enquiryButton">Request a Quote</ProjectLink>
          {company.phone && <ProjectLink href={`tel:${company.phone.replace(/\s/g, "")}`}>Call {company.phone}</ProjectLink>}
        </div>
      </div>
    </section>
  );
}
