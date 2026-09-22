import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { toast } from "sonner";

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Thank you. Your official enquiry has been submitted successfully.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-[#111722] text-white border-t border-b border-border/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Full-width Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6 border-b border-border/40 pb-8">
          <div>
            <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
              Official Communication
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-2 tracking-wide">
              OFFICIAL ENQUIRIES & CONTACT
            </h2>
          </div>
          <p className="text-slate-400 text-base max-w-md leading-relaxed">
            For official correspondence, technical inquiries, or department communication, please contact our office or submit an enquiry form.
          </p>
        </div>

        {/* Balanced 2-Column Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left - Contact Info List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-start gap-4 p-4 bg-[#161D29] border border-border/60 rounded-md">
              <div className="w-12 h-12 bg-amber/10 border border-amber/30 rounded-md flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="text-white font-display text-xl tracking-wide">Call Us</h3>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="text-slate-400 hover:text-amber transition-colors text-sm font-medium block mt-0.5"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#161D29] border border-border/60 rounded-md">
              <div className="w-12 h-12 bg-amber/10 border border-amber/30 rounded-md flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="text-white font-display text-xl tracking-wide">WhatsApp Correspondence</h3>
                <a
                  href={`https://wa.me/${siteConfig.whatsappRaw.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-amber transition-colors text-sm font-medium block mt-0.5"
                >
                  {siteConfig.whatsapp}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#161D29] border border-border/60 rounded-md">
              <div className="w-12 h-12 bg-amber/10 border border-amber/30 rounded-md flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="text-white font-display text-xl tracking-wide">Email Us</h3>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-slate-400 hover:text-amber transition-colors text-sm font-medium block mt-0.5"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#161D29] border border-border/60 rounded-md">
              <div className="w-12 h-12 bg-amber/10 border border-amber/30 rounded-md flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="text-white font-display text-xl tracking-wide">Office Address</h3>
                <p className="text-slate-400 text-sm font-medium mt-0.5 leading-relaxed">
                  {siteConfig.address.street}
                </p>
                <p className="text-slate-400 text-sm font-medium">
                  {siteConfig.address.city}, {siteConfig.address.district}, {siteConfig.address.state} {siteConfig.address.pincode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#161D29] border border-border/60 rounded-md">
              <div className="w-12 h-12 bg-amber/10 border border-amber/30 rounded-md flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="text-white font-display text-xl tracking-wide">Working Hours</h3>
                {siteConfig.workingHours.map((wh) => (
                  <p key={wh.days} className="text-slate-400 text-sm font-medium mt-0.5">
                    {wh.days}: {wh.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Official Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#161D29] rounded-md p-8 border border-border/60 shadow-card">
            <h3 className="font-display text-2xl sm:text-3xl text-white mb-2 tracking-wide">
              SEND AN ENQUIRY
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mb-6">
              Submit your inquiry or correspondence details to reach our office management team.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="text-white text-xs font-semibold uppercase tracking-wider mb-2 block">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-[#111722] border border-border/80 rounded-md text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phoneNumber" className="text-white text-xs font-semibold uppercase tracking-wider mb-2 block">
                    Phone Number *
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    required
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 bg-[#111722] border border-border/80 rounded-md text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="emailAddress" className="text-white text-xs font-semibold uppercase tracking-wider mb-2 block">
                  Email Address *
                </label>
                <input
                  id="emailAddress"
                  name="emailAddress"
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 bg-[#111722] border border-border/80 rounded-md text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber transition-colors"
                />
              </div>

              <div>
                <label htmlFor="projectSector" className="text-white text-xs font-semibold uppercase tracking-wider mb-2 block">
                  Sector / Capability Focus
                </label>
                <select
                  id="projectSector"
                  name="projectSector"
                  className="w-full px-4 py-3 bg-[#111722] border border-border/80 rounded-md text-white text-sm focus:outline-none focus:border-amber transition-colors"
                >
                  <option value="water">Water Reservoir Construction</option>
                  <option value="road">Road Construction & Highways</option>
                  <option value="infrastructure">Infrastructure & Civil Works</option>
                  <option value="renovation">Renovation & Restoration</option>
                  <option value="general">General Enquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="enquiryDetails" className="text-white text-xs font-semibold uppercase tracking-wider mb-2 block">
                  Enquiry Details *
                </label>
                <textarea
                  id="enquiryDetails"
                  name="enquiryDetails"
                  rows={4}
                  required
                  placeholder="Please state the details of your inquiry..."
                  className="w-full px-4 py-3 bg-[#111722] border border-border/80 rounded-md text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full font-semibold uppercase tracking-wider"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                <Send className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
