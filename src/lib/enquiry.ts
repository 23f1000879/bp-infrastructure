import { siteConfig } from "@/config/site";
import { enquiryTypes } from "@/data/services";

export interface Enquiry {
  name: string;
  phone: string;
  type: string;
  location: string;
  details: string;
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${siteConfig.whatsappRaw.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const generalWhatsappUrl = whatsappUrl(
  "Hello B P Infrastructure, I would like to discuss a project.",
);

export const formatEnquiry = ({ name, phone, type, location, details }: Enquiry) =>
  [
    "New project enquiry",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Work: ${enquiryTypes.find((t) => t.id === type)?.label ?? type}`,
    location.trim() && `Location: ${location.trim()}`,
    details.trim() && `Details: ${details.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

export const emailUrl = (message: string) =>
  `mailto:${siteConfig.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(message)}`;

/** Without a key the form falls back to opening the visitor's email app. */
export const canEmailDirectly = () => siteConfig.web3formsKey !== "";

/** Emails the enquiry to the office. Rejects unless the service confirms it was sent. */
export const emailEnquiry = async (enquiry: Enquiry, botcheck: boolean) => {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: siteConfig.web3formsKey,
      subject: `Project enquiry from ${enquiry.name.trim()}`,
      message: formatEnquiry(enquiry),
      botcheck,
    }),
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || result.success !== true) throw new Error(result.message ?? "Enquiry was not sent");
};
