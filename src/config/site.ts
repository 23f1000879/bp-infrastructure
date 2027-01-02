export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  /** Web3Forms access key. It is safe to publish: it can only send to the inbox it was made for. */
  web3formsKey: string;
  address: {
    street: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    full: string;
  };
  mapsUrl: string;
  directionsUrl: string;
  embedUrl: string;
  workingHours: {
    days: string;
    hours: string;
  }[];
  stats: {
    value: string;
    label: string;
    id: string;
    foundedYear?: number;
  }[];
  certifications: string[];
  clients: {
    name: string;
    fullName?: string;
  }[];
}

export const siteConfig: SiteConfig = {
  name: "B P INFRASTRUCTURE",
  legalName: "B P Infrastructure",
  tagline: "BUILDING THE FUTURE WITH EXCELLENCE",
  description:
    "Delivering world-class construction and civil engineering solutions for Government and industrial projects with quality and safety.",
  phone: "+91 7014941599",
  phoneRaw: "+917014941599",
  whatsapp: "+91 9414195422",
  whatsappRaw: "+919414195422",
  email: "rameshwarlal5422@gmail.com",
  web3formsKey: "64dde813-e45d-4f3c-84ec-795ee6b8c1cd",
  address: {
    street: "Near thakurji ka mandir, Village Desalsar Bhatiyan",
    city: "Nokha",
    district: "Bikaner",
    state: "Rajasthan",
    pincode: "334803",
    full: "Near thakurji ka mandir, Village Desalsar Bhatiyan, Nokha, Bikaner, Rajasthan 334803",
  },
  mapsUrl: "https://maps.app.goo.gl/z3U24Za2jaqoPbpb8",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=27.6608099,73.3115453",
  embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.8274459468466!2d73.31154529999999!3d27.660809900000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393ff94333228cc7%3A0x7d69bd17a93680f5!2sBP%20infrastructure!5e0!3m2!1sen!2sin!4v1787843337346!5m2!1sen!2sin",
  workingHours: [
    { days: "Mon - Fri", hours: "8:00 AM - 6:00 PM" },
    { days: "Sat", hours: "9:00 AM - 2:00 PM" },
  ],
  stats: [
    { id: "projects", value: "30+", label: "Projects Completed" },
    { id: "team", value: "10+", label: "Expert Team Members" },
    { id: "experience", value: "6+", label: "Years of Excellence", foundedYear: 2019 },
    { id: "satisfaction", value: "95%", label: "Client Satisfaction" },
    { id: "value", value: "₹3Cr+", label: "Total Project Value" },
  ],
  certifications: [
    "ISO 9001:2015 Certified Quality Management",
    "Advanced Safety Protocols & OSHA Compliance",
    "Sustainable & Green Building Practices",
    "State-of-the-Art Equipment & Technology",
    "Experienced Team of 10+ Professionals",
    "On-Time & On-Budget Project Delivery",
  ],
  clients: [
    { name: "PWD Bikaner", fullName: "Public Works Department Bikaner" },
    { name: "WDSC Bikaner", fullName: "Water Development & Soil Conservation Bikaner" },
    { name: "WDSC Chittorgarh", fullName: "Water Development & Soil Conservation Chittorgarh" },
    { name: "DCF Forest Bikaner", fullName: "Deputy Conservator of Forests Bikaner" },
  ],
};
