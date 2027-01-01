import { useEffect, useState } from "react";
import { MessageSquare, Phone } from "lucide-react";
import { useLocation } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { generalWhatsappUrl } from "@/lib/enquiry";

/** Call and WhatsApp within thumb reach. It steps aside for the build story, the form and the footer. */
const MobileContactBar = () => {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      const story = document.getElementById("build-story");
      const stop = document.getElementById("enquiry") ?? document.querySelector("footer");
      const started = story ? story.getBoundingClientRect().bottom < view * 0.5 : window.scrollY > view * 0.4;
      setVisible(started && (!stop || stop.getBoundingClientRect().top > view));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <a
        href={`tel:${siteConfig.phoneRaw}`}
        className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-ink font-semibold"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call
      </a>
      <a
        href={generalWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber font-semibold text-ink"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
};

export default MobileContactBar;
