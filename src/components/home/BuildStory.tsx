import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generalWhatsappUrl } from "@/lib/enquiry";
import { sectionProgress, stageAt, stageRests } from "@/three/timeline";

const stills = import.meta.glob<string>("../../assets/stages/*.webp", { eager: true, import: "default", query: "?url" });
const still = (stage: number, shape: "wide" | "phone") => stills[`../../assets/stages/reservoir-${stage}-${shape}.webp`];

const stages = [
  {
    name: "Dig",
    title: "First, the ground opens",
    text: "The basin is cut to shape, with sloping banks on every side.",
  },
  {
    name: "Stone",
    title: "Stone goes down by hand",
    text: "Crews lay it course by course, from the floor to the rim.",
  },
  {
    name: "Edge",
    title: "Concrete locks the rim",
    text: "A solid edge holds the banks. A fence keeps people and animals safe.",
  },
  {
    name: "Water",
    title: "Then the water comes",
    text: "Dry ground now stores water. Touch the surface and see.",
  },
  {
    name: "Road",
    title: "And a road to reach it",
    text: "We build roads the same way: a firm base first, then the surface.",
  },
];

type DeviceHints = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

/** Devices and networks that are better served by still pictures. Browsers without these hints get the 3D. */
const prefersStills = () => {
  const { connection, deviceMemory, hardwareConcurrency } = navigator as DeviceHints;
  return (
    connection?.saveData ||
    /2g|3g/.test(connection?.effectiveType ?? "") ||
    (deviceMemory !== undefined && deviceMemory <= 2) ||
    (hardwareConcurrency !== undefined && hardwareConcurrency <= 2)
  );
};

const firstTouch = ["scroll", "pointerdown", "touchstart", "keydown"] as const;

const BuildStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  // "waiting" shows the opening picture, which matches the first frame of the 3D.
  const [mode, setMode] = useState<"waiting" | "live" | "stills">("waiting");
  const live = mode === "live";
  const picture = mode === "stills" ? stage : 0;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const update = () => setStage(stageAt(sectionProgress(section)));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (prefersStills()) {
      setMode("stills");
      return;
    }
    const light = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    let stop: (() => void) | undefined;
    let cancelled = false;
    let started = false;
    let timer = 0;

    const start = async () => {
      if (started) return;
      started = true;
      unlisten();
      try {
        const { startReservoir } = await import("@/three/reservoirScene");
        if (cancelled || !canvasRef.current || !sectionRef.current) return;
        stop = await startReservoir({
          canvas: canvasRef.current,
          section: sectionRef.current,
          light,
          onReady: () => setMode("live"),
          onLost: () => setMode("stills"),
        });
        if (cancelled) stop();
      } catch (error) {
        console.warn("The 3D scene is off, showing still pictures:", error);
        if (!cancelled) setMode("stills");
      }
    };
    const unlisten = () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      firstTouch.forEach((name) => window.removeEventListener(name, start));
    };
    // The page comes first: the 3D starts on the first touch or scroll, or shortly after loading.
    const schedule = () => {
      timer = window.setTimeout(start, light ? 2000 : 200);
    };
    firstTouch.forEach((name) => window.addEventListener(name, start, { passive: true }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule);

    return () => {
      cancelled = true;
      unlisten();
      stop?.();
    };
  }, []);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + stageRests[index] * (section.offsetHeight - window.innerHeight) });
  };

  return (
    <section ref={sectionRef} id="build-story" aria-label="How a reservoir is built" className="relative h-[520svh]">
      <div className="sticky top-0 h-[100svh] min-h-[34rem] overflow-hidden bg-gradient-to-b from-[#a9cae6] via-[#cfe1ef] to-background">
        <picture>
          <source media="(max-aspect-ratio: 95/100)" srcSet={still(picture, "phone")} />
          <img
            src={still(picture, "wide")}
            alt=""
            {...{ fetchpriority: "high" }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${live ? "opacity-0" : ""}`}
          />
        </picture>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="3D cutaway of a stone-lined reservoir in desert ground, with a road beside it. Scrolling builds it step by step."
          className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${
            live ? "" : "opacity-0"
          }`}
        />

        <div className="wrap pointer-events-none relative flex h-full flex-col justify-end pb-6 lg:justify-center lg:pb-0">
          <div className="relative lg:w-[44%]">
            <div
              className={`transition-[opacity,visibility] duration-300 ${stage === 0 ? "" : "invisible opacity-0 max-lg:absolute max-lg:bottom-0"}`}
            >
              <h1 className="title-page animate-rise">We make desert ground hold water</h1>
              <p className="mt-4 max-w-[30rem] leading-relaxed sm:text-lg lg:mt-5 lg:text-xl lg:leading-relaxed">
                B P Infrastructure builds reservoirs and roads across Rajasthan. Based in Nokha, Bikaner, since 2019.
              </p>
              <div className="pointer-events-auto mt-6 flex flex-wrap gap-2 sm:gap-3 lg:mt-7">
                <Button asChild variant="hero" size="xl" className="max-sm:h-12 max-sm:flex-1 max-sm:px-4 max-sm:text-base">
                  <a href="#enquiry">
                    Discuss your project
                    <ArrowRight aria-hidden="true" className="max-sm:hidden" />
                  </a>
                </Button>
                <Button asChild variant="heroOutline" size="xl" className="max-sm:h-12 max-sm:flex-1 max-sm:px-4 max-sm:text-base">
                  <a href={generalWhatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageSquare aria-hidden="true" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            {stages.map((item, i) => (
              <div
                key={item.name}
                className={`absolute inset-x-0 bottom-0 transition-[opacity,transform,visibility] duration-500 lg:bottom-auto lg:top-1/2 ${
                  stage === i + 1 ? "lg:-translate-y-1/2" : "invisible translate-y-4 opacity-0"
                }`}
              >
                <h2 className="title-page lg:text-[clamp(3rem,5.4vw,5rem)]">{item.title}</h2>
                <p className="mt-5 max-w-[28rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <nav aria-label="Build stages" className="pointer-events-auto mt-6 lg:absolute lg:bottom-8 lg:mt-0">
            <ol className="flex gap-1 sm:gap-2">
              {stages.map((item, i) => (
                <li key={item.name} className="max-sm:flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i + 1)}
                    aria-current={stage === i + 1 ? "step" : undefined}
                    className={`min-h-11 w-full border-t-[3px] pr-2 pt-1 text-left text-sm font-semibold transition-colors sm:w-24 sm:text-base ${
                      stage > i ? "border-amber" : "border-ink/25 hover:border-ink"
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default BuildStory;
