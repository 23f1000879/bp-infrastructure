import { siteConfig } from "@/config/site";
import { MapPin, ExternalLink, Navigation, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const OfficeLocationMap = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#F7F8FA] border-t border-b border-[#D9DEE5]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#D9DEE5] pb-6">
          <div>
            <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
              REGIONAL OFFICE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-[#111722] mt-2 tracking-wide">
              OFFICE LOCATION
            </h2>
          </div>
          <p className="text-[#6B7280] text-sm max-w-md">
            Visit or contact our regional office located in Desalsar Bhatiyan, Nokha (Bikaner District, Rajasthan).
          </p>
        </div>

        {/* Grid Layout: Left Info, Right Map */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-md border border-[#D9DEE5] shadow-sm space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber/10 border border-amber/30 rounded-sm mb-3">
                <MapPin className="w-3.5 h-3.5 text-amber" />
                <span className="text-amber text-xs font-semibold uppercase tracking-wider">
                  Bikaner District
                </span>
              </div>
              <h3 className="font-display text-2xl text-[#111722] tracking-wide">
                B P INFRASTRUCTURE OFFICE
              </h3>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#E5E7EB] text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                    Office Location
                  </span>
                  <div className="text-[#111722] font-medium mt-1 leading-relaxed space-y-0.5">
                    <p className="font-semibold text-[#111722]">B P Infrastructure</p>
                    <p>Near Thakurji Ka Mandir</p>
                    <p>Village Desalsar Bhatiyan</p>
                    <p>Nokha, Bikaner</p>
                    <p>Rajasthan 334803</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                    Phone
                  </span>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="text-[#111722] hover:text-amber font-medium transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                    Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#111722] hover:text-amber font-medium transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                    Office Hours
                  </span>
                  {siteConfig.workingHours.map((wh) => (
                    <p key={wh.days} className="text-[#111722] font-medium">
                      {wh.days}: {wh.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                variant="hero"
                size="default"
                className="flex-1 font-semibold uppercase tracking-wider text-xs"
              >
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open BP Infrastructure location in Google Maps app or browser"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open in Google Maps
                </a>
              </Button>

              <Button
                asChild
                size="default"
                className="flex-1 font-semibold uppercase tracking-wider text-xs bg-white border border-amber text-[#111722] hover:bg-amber/10 transition-colors"
              >
                <a
                  href={siteConfig.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get driving directions to BP Infrastructure office"
                >
                  <Navigation className="w-4 h-4 mr-2 text-amber" />
                  Get Directions
                </a>
              </Button>
            </div>
          </div>

          {/* Right Map Viewport (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-md border border-[#D9DEE5] overflow-hidden shadow-sm relative">
            <div className="w-full h-[320px] sm:h-[400px] lg:h-[450px] bg-[#F7F8FA] relative">
              <iframe
                title="B P Infrastructure Office Location Map - Nokha, Bikaner, Rajasthan"
                src={siteConfig.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
