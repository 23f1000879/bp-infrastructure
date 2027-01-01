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
