import { forwardRef } from "react";
import LeadForm from "@/components/LeadForm";
import { siteConfig } from "@/config/site";

interface EnquirySectionProps {
  type: string;
  onTypeChange: (type: string) => void;
  as?: "h1" | "h2";
}

const linkClass =
  "inline-flex items-center min-h-11 font-semibold text-white underline decoration-amber decoration-2 underline-offset-[6px] hover:decoration-4";

const EnquirySection = forwardRef<HTMLElement, EnquirySectionProps>(({ type, onTypeChange, as: Title = "h2" }, ref) => (
  <section
    ref={ref}
    id="enquiry"
    aria-labelledby="enquiry-heading"
    className={`scroll-mt-16 bg-ink text-slate-300 pb-20 lg:pb-28 ${Title === "h1" ? "pt-32 lg:pt-44" : "pt-20 lg:pt-28"}`}
  >
    <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <Title id="enquiry-heading" className={`text-white ${Title === "h1" ? "title-page" : "title-section"}`}>
          Tell us about your site
        </Title>
        <p className="mt-5 max-w-[28rem] text-lg leading-relaxed">
          Your name and number are enough to start. Prefer to talk? Call the office.
        </p>
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className="mt-8 inline-block text-3xl lg:text-4xl font-bold tracking-[-0.02em] text-amber hover:underline underline-offset-8"
        >
          {siteConfig.phone}
        </a>
        <dl className="mt-8 space-y-5">
          <div>
            <dt className="font-semibold text-white">Office hours</dt>
            {siteConfig.workingHours.map((wh) => (
              <dd key={wh.days}>
                {wh.days}: {wh.hours}
              </dd>
            ))}
          </div>
          <div>
            <dt className="font-semibold text-white">Office</dt>
            <dd className="max-w-[24rem] leading-relaxed">{siteConfig.address.full}</dd>
            <dd>
              <a href={siteConfig.directionsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Get directions
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-white">Email</dt>
            <dd>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-7 rounded-md bg-ink-raised p-5 sm:p-8 lg:p-10">
        <LeadForm type={type} onTypeChange={onTypeChange} />
      </div>
    </div>
  </section>
));
EnquirySection.displayName = "EnquirySection";

export default EnquirySection;
