import { ArrowRight, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { generalWhatsappUrl } from "@/lib/enquiry";

const EnquiryBand = ({ title, type }: { title: string; type?: string }) => (
  <section className="bg-sky">
    <div className="wrap flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24">
      <h2 className="title-section max-w-[18ch]">{title}</h2>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="hero" size="xl">
          <Link to={type ? `/contact?type=${type}` : "/contact"}>
            Discuss your project
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="heroOutline" size="xl">
          <a href={generalWhatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageSquare aria-hidden="true" />
            WhatsApp us
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default EnquiryBand;
