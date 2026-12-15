// Hero工廠 H07 Collage Stack — designed slide fans real paintings (never cropped)
// and tilts them in 3D with the cursor (desktop only); photo slides follow with their own copy.
import { useEffect, useRef } from "react";
import type React from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import emitFlow2102_1 from "@/assets/emit-flow-2102-1.webp";
import emitFlow1706 from "@/assets/emit-flow-1706.webp";
import emitFlow2508 from "@/assets/emit-flow-2508.webp";
import emitFlow1302 from "@/assets/emit-flow-1302.webp";
import emitFlow1109 from "@/assets/emit-flow-1109.webp";
import emitFlow1803 from "@/assets/emit-flow-1803.webp";
import emitFlow1301 from "@/assets/emit-flow-1301.webp";

// Header (64px mobile / 80px md+) is transparent over the hero, so its height is added to each target:
// phone max(440,min(560,100svh−64−120))+64, tablet min(70svh,640)+80, laptop/desktop max(460,min(80svh,750,100svh−80−64))+80.
const HERO_H =
  "h-[max(504px,min(624px,calc(100svh-120px)))] md:h-[min(calc(70svh+80px),720px)] lg:h-[max(540px,min(calc(80svh+80px),830px,calc(100svh-64px)))]";

const btnSolid =
  "inline-flex items-center justify-center h-11 px-7 font-sans text-[10px] tracking-[0.3em] uppercase bg-white text-[#2E3238] hover:bg-white/85 transition-colors";
const btnLine =
  "inline-flex items-center justify-center h-11 px-7 font-sans text-[10px] tracking-[0.3em] uppercase border border-white/45 text-white hover:bg-white/10 transition-colors";

function Buttons({ primary, secondary }: { primary: [string, string]; secondary: [string, string] }) {
  return (
    <div data-hero-in className="mt-8 flex flex-wrap gap-3">
      <Link to={primary[1]} className={btnSolid}>{primary[0]}</Link>
      <Link to={secondary[1]} className={`${btnLine} max-sm:hidden`}>{secondary[0]}</Link>
    </div>
  );
}

/* Fanned stack of whole paintings; tilts toward the cursor on desktop. */
const STACK = [
  { src: emitFlow2102_1, title: "Emit Flow #2102-1", r: -11, x: -34, y: 6 },
  { src: emitFlow1706, title: "Emit Flow #1706", r: -3, x: -10, y: -8 },
  { src: emitFlow1302, title: "Emit Flow #1302", r: 6, x: 16, y: 10 },
  { src: emitFlow2508, title: "Emit Flow #2508", r: 13, x: 36, y: -4 },
];

function TiltStack() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const w = wrap.current, s = stage.current;
    if (!w || !s) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 1024) return;
    const host = w.closest("section") ?? w;
    const rx = gsap.quickTo(s, "rotationX", { duration: 0.9, ease: "power3" });
    const ry = gsap.quickTo(s, "rotationY", { duration: 0.9, ease: "power3" });
    const cards = s.querySelectorAll<HTMLElement>("[data-card]");
    const move = (e: Event) => {
      const p = e as PointerEvent;
      const r = w.getBoundingClientRect();
      const nx = (p.clientX - (r.left + r.width / 2)) / r.width;
      const ny = (p.clientY - (r.top + r.height / 2)) / r.height;
      ry(gsap.utils.clamp(-14, 14, nx * 22));
      rx(gsap.utils.clamp(-10, 10, -ny * 16));
      cards.forEach((c, i) => gsap.to(c, { x: nx * (i + 1) * 6, duration: 0.8, ease: "power3", overwrite: "auto" }));
    };
    const leave = () => { rx(0); ry(0); cards.forEach((c) => gsap.to(c, { x: 0, duration: 0.8 })); };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div ref={wrap} className="relative h-full w-full" style={{ perspective: "1400px" }} aria-hidden>
      <div ref={stage} className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
        {STACK.map((a, i) => (
          <div
            key={a.title}
            data-card
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%,-50%) translate(${a.x}%, ${a.y}%) rotate(${a.r}deg) translateZ(${i * 26}px)`,
            }}
          >
            <img
              src={a.src}
              alt=""
              className="block h-[clamp(96px,18svh,300px)] md:h-[clamp(120px,16svh,300px)] lg:h-[clamp(120px,24svh,300px)] w-auto max-w-none border-[6px] border-[#F7F5F0] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <div className="mx-auto grid h-full max-w-[1400px] grid-rows-[minmax(110px,32%)_1fr] gap-2 px-6 pb-16 pt-[76px] md:px-16 md:pt-24 lg:grid-cols-[1fr_1.05fr] lg:grid-rows-1 lg:items-center lg:gap-10 lg:px-24">
      <div className="lg:order-2 h-full min-h-0">
        <TiltStack />
      </div>
      <div className="self-end lg:order-1 lg:self-center">
        <p data-hero-in className="font-sans text-[10px] uppercase tracking-[0.5em] text-white/60">Taiwanese-Canadian Abstract Painter</p>
        <h1 data-hero-title className="mt-4 font-serif font-light leading-[0.92] tracking-wide text-white text-[clamp(40px,min(7.5vw,12svh),112px)]">
          John<br />Han-Chang<br />Lin
        </h1>
        <p data-hero-in className="mt-4 font-serif text-lg italic tracking-wider text-white/60 md:text-xl">林漢章 · Emit Flow, 2010–2025</p>
        <Buttons primary={["View Gallery", "/gallery"]} secondary={["About the Artist", "/about"]} />
      </div>
    </div>
  );
}

function Story({ eyebrow, title, body, zh, caption, primary, secondary }: {
  eyebrow: string; title: React.ReactNode; body: string; zh: string; caption: string;
  primary: [string, string]; secondary: [string, string];
}) {
  return (
    <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-20 md:px-16 lg:px-24">
      <div className="max-w-[720px] text-white">
        <p data-hero-in className="font-sans text-[10px] uppercase tracking-[0.45em] text-white/75">{eyebrow}</p>
        <h2 data-hero-title className="mt-4 font-serif font-light leading-[0.98] text-[clamp(40px,min(6vw,10svh),88px)]">{title}</h2>
        <p data-hero-in className="mt-5 max-w-[520px] font-sans text-base leading-relaxed text-white/90 md:text-lg">{body}</p>
        <p data-hero-in className="mt-2 font-serif text-base italic text-white/70">{zh}</p>
        <Buttons primary={primary} secondary={secondary} />
      </div>
      <p data-hero-in className="absolute bottom-6 right-6 hidden font-sans text-[10px] uppercase tracking-[0.3em] text-white/60 md:right-16 md:block lg:right-24">{caption}</p>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  { kind: "designed", canvas: "none", reveal: "fade", textFx: "lines", content: <Intro /> },
  {
    kind: "photo", src: emitFlow1109, alt: "Detail of Emit Flow #1109, blue and white abstract painting by John Han-Chang Lin", reveal: "shutters", textFx: "chars",
    content: (
      <Story eyebrow="The Practice" caption="Detail · Emit Flow #1109 · 2011"
        title={<>Pigment, gravity,<br /><em>time.</em></>}
        body="For Lin, painting is not an act of control but a dialogue with the material."
        zh="顏料、重力與時間"
        primary={["Read His Story", "/about"]} secondary={["View Gallery", "/gallery"]} />
    ),
  },
  {
    kind: "photo", src: emitFlow1803, alt: "Detail of Emit Flow #1803, pink and violet abstract painting by John Han-Chang Lin", reveal: "diagonal", textFx: "blur",
    content: (
      <Story eyebrow="The Collection" caption="Detail · Emit Flow #1803 · 2018"
        title={<>Explore the<br /><em>Emit Flow</em> series.</>}
        body="Abstract landscapes from 2010 to 2025, browsable by colour."
        zh="瀏覽 Emit Flow 系列"
        primary={["View Gallery", "/gallery"]} secondary={["Exhibitions", "/exhibitions"]} />
    ),
  },
  {
    kind: "photo", src: emitFlow1301, alt: "Detail of Emit Flow #1301, green and blue abstract painting by John Han-Chang Lin", reveal: "zoom", textFx: "words",
    content: (
      <Story eyebrow="Collectors" caption="Detail · Emit Flow #1301 · 2013"
        title={<>Bring a painting<br /><em>home.</em></>}
        body="For acquisition inquiries, exhibition opportunities or general correspondence, contact the studio."
        zh="作品收藏洽詢"
        primary={["Collector Inquiry", "/contact"]} secondary={["View Gallery", "/gallery"]} />
    ),
  },
];

export default function HeroSlider() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`bg-[#24272c] ${HERO_H}`}
      overlay="linear-gradient(0deg, rgba(20,22,26,0.82) 0%, rgba(20,22,26,0.42) 50%, rgba(20,22,26,0.5) 100%)"
      designedBg="radial-gradient(90% 80% at 72% 50%, #3b4048 0%, #272a30 55%, #1a1c20 100%)"
      accent="#ffffff"
    />
  );
}
