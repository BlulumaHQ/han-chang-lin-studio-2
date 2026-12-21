// HD custom: dark bar that matches the hero, turns gesso once you scroll past it.
// LG custom: the signature writes itself in; hover dips it in cerulean.
// LD custom: a primed sheet, the signature is written on it, then the sheet lifts off like a canvas from the easel.
// FT custom: primer drips run down over the dark footer (longer near the cursor) above the giant signature.
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRANDS, BUILT_BY, PREVIEW_MODE, SITE_NAME } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { HSIN_HSIN, PIGMENTS } from "@/lib/facts";
import { FakeLink } from "./fake-link";
import { Logo, Signature } from "./logo";

export const MENU = ["Works", "About", "Exhibitions", "Events & Press", "Contact"] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > Math.min(window.innerHeight * 0.6, 520));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const light = past && !open;
  return (
    <header className={`sticky top-0 z-40 transition-colors duration-500 ${light ? "bg-gesso/95 text-ink shadow-[0_1px_0_rgba(23,25,27,.12)] backdrop-blur" : "bg-slate text-paper"}`}>
      <div className="wrap flex h-[84px] items-center justify-between gap-6 max-md:h-[64px]">
        <Link to="/" className="logo-link shrink-0" aria-label={`${SITE_NAME}, home`}>
          <Logo animate className="h-[58px] w-auto max-md:h-[42px]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {MENU.map((m) => (
            <FakeLink key={m} className="group relative py-3 text-[16px] no-underline">
              {m}
              <span aria-hidden className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
            </FakeLink>
          ))}
          <a href="#inquiry" className={`btn ${light ? "btn-ultra" : "btn-cer"}`}>Collector inquiry</a>
        </nav>
        <button type="button" className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span aria-hidden className="relative block h-4 w-7">
            <span className={`absolute left-0 top-0 h-px w-7 bg-current transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-2 h-px w-7 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-4 h-px w-7 bg-current transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav aria-label="Main" className="border-t border-paper/15 bg-slate px-5 pb-6 pt-2 text-paper lg:hidden">
          {MENU.map((m) => (
            <FakeLink key={m} className="disp flex min-h-12 items-center border-b border-paper/10 text-[26px] no-underline">{m}</FakeLink>
          ))}
          <a href="#inquiry" onClick={() => setOpen(false)} className="btn btn-cer mt-5 w-full">Collector inquiry</a>
        </nav>
      )}
    </header>
  );
}

/** Primer drips hanging over the dark footer. The ones near the cursor run longer. */
function Drips() {
  const ref = useRef<SVGSVGElement>(null);
  const N = 26;
  const base = useRef(Array.from({ length: N }, (_, i) => 16 + ((i * 37) % 11) * 5 + (i % 5 === 0 ? 26 : 0)));
  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const drips = [...svg.querySelectorAll<SVGGElement>("[data-drip]")];
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { svg.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(svg);
    const move = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      if (e.clientY > r.bottom + 260 || e.clientY < r.top - 200) return;
      const x = ((e.clientX - r.left) / r.width) * 1000;
      drips.forEach((d, i) => {
        const cx = (i + 0.5) * (1000 / N);
        const k = Math.max(0, 1 - Math.abs(cx - x) / 140);
        d.style.setProperty("--grow", String(1 + k * 0.9));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 1000 170" preserveAspectRatio="none" className="drips block h-[110px] w-full md:h-[170px]" aria-hidden>
      <rect width="1000" height="10" fill="#EFEEEA" />
      {base.current.map((h, i) => {
        const x = (i + 0.5) * (1000 / N), w = 10 + ((i * 13) % 7) * 2.4;
        const fill = i % 7 === 3 ? PIGMENTS[0]!.colors[2] : i % 9 === 5 ? PIGMENTS[1]!.colors[2] : "#EFEEEA";
        return (
          <g key={i} data-drip style={{ transformOrigin: `${x}px 0px`, transitionDelay: `${(i % 6) * 60}ms` }}>
            <path d={`M${x - w / 2} 0 L${x - w / 2} ${h} Q${x - w / 2} ${h + w * 0.9} ${x} ${h + w * 0.9} Q${x + w / 2} ${h + w * 0.9} ${x + w / 2} ${h} L${x + w / 2} 0 Z`} fill={fill} />
          </g>
        );
      })}
    </svg>
  );
}

export function SiteFooter() {
  const brand = BUILT_BY === "none" ? null : BRANDS[BUILT_BY];
  return (
    <footer className="relative overflow-hidden bg-slate text-paper">
      <Drips />
      <div className="wrap relative grid gap-10 pb-8 pt-10 md:grid-cols-[1.3fr_1fr_1fr] md:pt-14">
        <div>
          <p className="disp m-0 text-[clamp(28px,3vw,40px)]">Studio in Vancouver.</p>
          <p className="mb-0 mt-3 max-w-[30em] text-paper/85">Acquisitions, exhibitions and general correspondence go through the collector inquiry.</p>
          <a href="#inquiry" className="btn btn-cer mt-6">Collector inquiry</a>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 md:grid-cols-1">
          {MENU.map((m) => <FakeLink key={m} className="flex min-h-11 items-center text-paper/90 no-underline hover:text-paper">{m}</FakeLink>)}
        </nav>
        <div className="text-paper/85">
          <p className="m-0 tc text-[18px] text-paper">林漢章</p>
          <p className="mb-0 mt-2">John Han-Chang Lin<br />Vancouver, Canada</p>
          <p className="mb-0 mt-4">Founder of <a href={HSIN_HSIN.founder} target="_blank" rel="noopener" className="ulink inline-flex min-h-11 items-center text-paper">{HSIN_HSIN.name}</a></p>
        </div>
      </div>
      {/* the signature, as large as the page allows, cut by the bottom edge */}
      <div className="relative -mb-[4vw] px-3 text-paper/[0.92] md:-mb-[3vw]">
        <Signature className="block h-auto w-full" />
      </div>
      <div className="relative border-t border-paper/15 bg-slate">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-[14px] text-paper/80">
          <p className="m-0">© {new Date().getFullYear()} {SITE_NAME}. Artworks © John Han-Chang Lin.</p>
          {brand && <p className="m-0">Web design by <a href={brand.url} target="_blank" rel="noopener" className="ulink text-paper">{brand.name}</a></p>}
          {PREVIEW_MODE && <p className="m-0 w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</p>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: once per session (html.ld is set before first paint in __root), never with reduced motion. */
export function Loader() {
  useEffect(() => {
    const h = document.documentElement;
    if (!h.classList.contains("ld")) return;
    const t = setTimeout(() => h.classList.add("ld-out"), 2300);
    const t2 = setTimeout(() => h.classList.remove("ld", "ld-out"), 3100);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);
  return (
    <div aria-hidden className="ld-screen fixed inset-0 z-[100] place-items-center bg-gesso text-ink">
      <div className="grid w-[min(560px,78vw)] gap-6">
        <Logo animate className="h-auto w-full" />
        <span className="ld-pour block h-[3px] w-full origin-left bg-ultra" />
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-gesso focus:p-3">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
