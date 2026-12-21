// John Han-Chang Lin Gallery, homepage concept. Idea: "the tilted canvas".
// He prepares a canvas, tilts it, and lets gravity move the pigment. The hero canvas leans toward the
// cursor and the paint runs downhill; a pigment line runs down the page; the footer is primer dripping.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { HeroV2, type HeroSlideData } from "./hero-factory/HeroV2";
import type { Combo } from "./hero-factory/registry";
import { Layout } from "./site-chrome";
import { PourCanvas } from "./pour";
import { FakeLink } from "./fake-link";
import { Signature } from "./logo";
import { Magnetic, Tilt } from "./parts/motion";
import { gsap, ScrollTrigger, reduced } from "./parts/kit";
import { EXHIBITIONS, HSIN_HSIN, MEDIUM, PIGMENTS, STEPS, WORKS, byId, workSrc, type Category, type Work } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

// Hero 工廠 v2 combo. L07 floating card = a museum wall label; slide 1 art is the custom pour canvas (B custom),
// fonts and colours come from `look` (custom F / P). Code logged in design_recent.
const COMBO: Combo = { L: 7, B: 1, R: [12, 2, 11], T: [4, 3, 7, 2], F: 1, C: 6, P: 1 };
const LOOK = { bg: "#121619", ink: "#EDEBE5", accent: "#6FA8DC", display: "Noto Serif Display", body: "Red Hat Text Variable", upper: false, weight: 400, scale: 0.92 };

const SLIDES: HeroSlideData[] = [
  {
    eyebrow: "John Han-Chang Lin 林漢章 · Emit Flow",
    title: "Conditions for a painting to *emerge*.",
    body: "Abstract landscapes formed by flowing pigment, gravity and time. Tilt the canvas, press to pour.",
    primary: { label: "See selected works", href: "#works" },
    secondary: { label: "Collector inquiry", href: "#inquiry" },
  },
  {
    eyebrow: "Emit Flow #1301 · 2013",
    title: "Green that found its *own way* down.",
    body: `${MEDIUM}, 18 × 36 in. Private collection.`,
    primary: { label: "See selected works", href: "#works" },
    src: workSrc(byId("1301")),
    alt: "Emit Flow #1301, an emerald abstract painting by John Han-Chang Lin",
  },
  {
    eyebrow: "New work · Emit Flow #2508 · 2025",
    title: "Mist, *settling* over water.",
    body: `${MEDIUM}, 22 × 26 in. Available for acquisition.`,
    primary: { label: "Ask about this work", href: "#inquiry" },
    src: workSrc(byId("2508")),
    alt: "Emit Flow #2508, a pale blue and violet abstract painting by John Han-Chang Lin",
  },
  {
    eyebrow: "In Vancouver since 1990",
    title: "Decades framing fine art, then *making* it.",
    body: "Years of handling and studying other artists' work in the frame shop led him to a studio of his own.",
    primary: { label: "Read his story", href: "#about" },
    src: workSrc(byId("1706")),
    alt: "Emit Flow #1706, a deep blue abstract painting by John Han-Chang Lin",
  },
];

const inquire = (id: string) => window.dispatchEvent(new CustomEvent("inquire", { detail: id }));

/* ── TR custom: one line of pigment runs down the left margin, drawn as you scroll ── */
function PigmentLine() {
  const path = useRef<SVGPathElement>(null);
  const head = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const p = path.current, h = head.current;
    if (!p || !h) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    if (reduced()) { p.style.strokeDashoffset = "0"; h.style.display = "none"; return; }
    p.style.strokeDashoffset = `${len}`;
    const st = ScrollTrigger.create({
      trigger: p.closest("[data-line]")!, start: "top 70%", end: "bottom 60%", scrub: 0.6,
      onUpdate: (s) => {
        p.style.strokeDashoffset = `${len * (1 - s.progress)}`;
        const pt = p.getPointAtLength(len * s.progress);
        h.setAttribute("cx", String(pt.x)); h.setAttribute("cy", String(pt.y));
      },
    });
    return () => st.kill();
  }, []);
  // A gently wandering run, like paint finding its way down a tilted canvas.
  const d = "M12 0 C 4 120, 22 220, 12 360 S 2 600, 14 760 S 24 1000, 10 1180 S 0 1420, 13 1600 S 22 1820, 12 2000";
  return (
    <svg aria-hidden viewBox="0 0 24 2000" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 top-0 hidden w-6 lg:block" style={{ left: "max(8px, calc((100vw - 1280px) / 2 + 6px))" }}>
      <path ref={path} d={d} fill="none" stroke="#24478F" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle ref={head} cx="12" cy="0" r="5" fill="#24478F" />
    </svg>
  );
}

/* ── Statement: the giant signature writes itself behind the quote (logo motif #1) ── */
function Statement() {
  const sec = useRef<HTMLElement>(null);
  const paths = useRef<SVGPathElement[]>([]);
  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const ps = paths.current.filter(Boolean);
    if (reduced()) return;
    const ctx = gsap.context(() => {
      ps.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
      gsap.to(ps, { strokeDashoffset: 0, ease: "none", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 40%", scrub: 0.8 } });
      gsap.fromTo("[data-par]", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from("[data-rise]", { y: 36, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 70%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="relative overflow-hidden bg-gesso py-24 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute -right-[12%] top-[8%] w-[min(1500px,135vw)] text-ultra/25 max-md:-right-[40%] max-md:top-[2%]">
        <Signature fill="none" stroke="currentColor" strokeWidth={1.4} pathRef={(e, i) => { if (e) paths.current[i] = e; }} className="h-auto w-full" />
      </div>
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20 lg:pl-16">
        <div>
          <p data-rise className="label m-0 text-ultra">Artist statement</p>
          <h2 data-rise className="disp mb-0 mt-6 text-[clamp(40px,5.6vw,84px)]">Painting is a form of <em className="text-ultra">meditation</em>.</h2>
          <p data-rise className="tc mb-0 mt-6 text-[20px] text-ink/85">「繪畫對我而言，是一種修行。」</p>
          <p data-rise className="mb-0 mt-8 max-w-[34em] text-[18px] text-ink/85">For Lin, painting is not an act of control but a dialogue between pigment, gravity and time. Images emerge slowly, through the natural movement of colour across the surface.</p>
        </div>
        <figure className="relative m-0 justify-self-end max-lg:w-[min(420px,100%)] max-lg:justify-self-start">
          <div className="overflow-hidden lg:w-[min(420px,32vw)]">
            <img data-par src="/images/john-han-chang-lin-pouring.webp" alt="John Han-Chang Lin pouring blue and yellow pigment onto a tilted canvas in his studio" width={562} height={1000} loading="lazy" className="block aspect-[4/5] w-full scale-[1.14] object-cover" />
          </div>
          <figcaption className="mt-3 text-[15px] text-ink/75">In the studio: pigment poured, canvas tilted.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ── Process: three canvases lean into place as you scroll (prepare, tilt, wait) ── */
function Process() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sec.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      const angles = [0, -14, 5];
      el.querySelectorAll<HTMLElement>("[data-lean]").forEach((c, i) => {
        gsap.fromTo(c, { rotate: 0, y: 40 }, { rotate: angles[i], y: 0, ease: "none", scrollTrigger: { trigger: c, start: "top 95%", end: "top 45%", scrub: 0.7 } });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  const crops = ["2507", "1609", "2510"].map(byId);
  return (
    <section ref={sec} className="relative bg-gesso2 py-24 lg:py-32">
      <div className="wrap lg:pl-16">
        <div className="max-w-[46rem]">
          <p className="label m-0 text-ultra">How a painting happens</p>
          <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Prepare. Tilt. <em className="text-ultra">Wait.</em></h2>
          <p className="mb-0 mt-5 text-[18px] text-ink/85">“I do not paint pictures. I create conditions for paintings to emerge.”</p>
        </div>
        <ol className="m-0 mt-14 grid list-none gap-12 p-0 md:grid-cols-3 md:gap-8 lg:gap-12">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <div className="grid h-[220px] place-items-center md:h-[260px]">
                <div data-lean className="relative aspect-[4/3] w-[78%] bg-[#F3F1EB] shadow-[0_24px_40px_-18px_rgba(18,22,25,.55)] outline outline-[6px] outline-[#F3F1EB]">
                  {i === 0 ? (
                    <div className="grid h-full w-full grid-cols-3 place-items-center gap-1 p-4" aria-hidden>
                      {PIGMENTS.map((p) => <span key={p.cat} className="aspect-square w-[62%] rounded-full" style={{ background: `radial-gradient(circle at 35% 35%, ${p.colors[2]}, ${p.colors[1]} 60%, ${p.colors[0]})` }} />)}
                    </div>
                  ) : (
                    <img src={workSrc(crops[i]!)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  )}
                </div>
              </div>
              <p className="m-0 mt-10 flex items-baseline gap-3"><span className="font-mono text-[15px] text-ultra">{s.n}</span><span className="disp text-[30px]">{s.t}</span><span className="tc text-[17px] text-ink/75">{s.zh}</span></p>
              <p className="mb-0 mt-3 max-w-[28em] text-ink/85">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Works: pick a colour family; paintings lean toward the cursor like a canvas in hand ── */
function Works() {
  const [cat, setCat] = useState<Category | "All">("All");
  const list = (cat === "All" ? WORKS.filter((w) => ["1609", "2508", "1302", "1806", "2509", "1208", "2507", "2103", "1708"].includes(w.id)) : WORKS.filter((w) => w.cat === cat)).slice(0, 9);
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !grid.current) return;
    gsap.fromTo(grid.current.children, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.06 });
  }, [cat]);
  return (
    <section id="works" className="relative scroll-mt-20 bg-slate py-24 text-paper lg:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[40rem]">
            <p className="label m-0 text-cerulean">Selected works · Emit Flow</p>
            <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Choose a <em className="text-cerulean">colour family</em>.</h2>
            <p className="mb-0 mt-5 text-[18px] text-paper/85">{MEDIUM}, 2012 to 2025. The artist sorts his work by the colour it settles into.</p>
          </div>
          <FakeLink className="btn btn-line-d">View the full gallery</FakeLink>
        </div>
        <div role="radiogroup" aria-label="Colour family" className="mt-10 flex flex-wrap gap-2">
          {(["All", ...PIGMENTS.map((p) => p.cat)] as const).map((c) => {
            const pg = PIGMENTS.find((p) => p.cat === c);
            const on = c === cat;
            return (
              <button key={c} type="button" role="radio" aria-checked={on} onClick={() => setCat(c)} className={`inline-flex min-h-11 items-center gap-2.5 border px-4 text-[16px] transition-colors ${on ? "border-paper bg-paper text-ink" : "border-paper/30 text-paper/90 hover:border-paper/70"}`}>
                {pg && <span aria-hidden className="h-3.5 w-3.5 rounded-full" style={{ background: `linear-gradient(135deg, ${pg.colors[1]}, ${pg.colors[2]})` }} />}
                {c}{pg && <span className="tc text-[14px] opacity-80">{pg.zh}</span>}
              </button>
            );
          })}
        </div>
        <div ref={grid} className="mt-12 columns-1 gap-8 sm:columns-2 lg:columns-3" aria-live="polite">
          {list.map((w) => <WorkCard key={w.id} w={w} />)}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ w }: { w: Work }) {
  return (
    <figure className="m-0 mb-10 break-inside-avoid">
      <Tilt max={6}>
        <div className="tilt-card relative overflow-hidden bg-slate2 shadow-[0_30px_50px_-30px_rgba(0,0,0,.9)]" onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`); }}>
          <img src={workSrc(w)} alt={`${w.title}, abstract painting by John Han-Chang Lin, ${w.year}`} width={w.w} height={w.h} loading="lazy" className="block h-auto w-full" />
          <span aria-hidden className="sheen pointer-events-none absolute inset-0" />
        </div>
      </Tilt>
      <figcaption className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="disp m-0 text-[22px]">{w.title}</p>
          <p className="m-0 mt-1 text-[15px] text-paper/80">{w.year} · {w.size}</p>
        </div>
        {w.available ? (
          <button type="button" onClick={() => inquire(w.id)} className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[15px] text-paper">
            <span aria-hidden className="h-2 w-2 rounded-full bg-cerulean" /> <span className="ulink">Available · inquire</span>
          </button>
        ) : (
          <span className="inline-flex min-h-11 shrink-0 items-center text-[15px] text-paper/75">Private collection</span>
        )}
      </figcaption>
    </figure>
  );
}

/* ── About teaser ── */
function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-gesso py-24 lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
        <div className="relative pb-16 pr-10 sm:pb-24 sm:pr-24">
          <img src="/images/john-han-chang-lin-frame-shop.webp" alt="John Han-Chang Lin in a picture framing shop, with moulding samples on the wall" width={1000} height={690} loading="lazy" className="block aspect-[10/7] w-full object-cover" />
          <figure className="absolute bottom-0 right-0 m-0 w-[44%] border-[8px] border-gesso">
            <img src="/images/john-han-chang-lin-portrait.webp" alt="Portrait of John Han-Chang Lin seated in his gallery" width={534} height={800} loading="lazy" className="block aspect-[3/4] w-full object-cover object-top" />
          </figure>
        </div>
        <div>
          <p className="label m-0 text-ultra">The artist · 林漢章</p>
          <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.4vw,60px)]">From the frame shop <em className="text-ultra">to the studio</em>.</h2>
          <p className="mb-0 mt-6 text-[18px] text-ink/85">John Han-Chang Lin is a Taiwanese-Canadian artist based in Vancouver. Since moving to Canada in 1990, he has built an approach to abstract painting rooted in the natural movement of pigment and gravity.</p>
          <p className="mb-0 mt-4 text-ink/85">A background in picture framing kept him close to fine art for decades: handling it, preserving it, studying how established artists worked. That familiarity with materials led him into the studio and to a voice of his own.</p>
          <p className="mb-0 mt-4 text-ink/85">He is also the founder of <a href={HSIN_HSIN.founder} target="_blank" rel="noopener" className="ulink">{HSIN_HSIN.name}</a>.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <FakeLink className="btn btn-line-l">About the artist</FakeLink>
            <a href={HSIN_HSIN.url} target="_blank" rel="noopener" aria-label="Hsin Hsin website" className="inline-flex min-h-11 items-center opacity-70 transition-opacity hover:opacity-100">
              <img src="/images/logo-hsin-hsin.png" alt="Hsin Hsin" width={414} height={130} className="h-9 w-auto" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Exhibitions teaser ── */
function Exhibitions() {
  return (
    <section className="relative bg-gesso2 py-24 lg:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <p className="label m-0 text-ultra">Exhibitions</p>
          <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Shown in <em className="text-ultra">Vancouver</em>.</h2>
          <ol className="m-0 mt-10 list-none border-t border-ink/20 p-0">
            {EXHIBITIONS.map((e) => (
              <li key={e.title} className="grid gap-x-8 gap-y-1 border-b border-ink/20 py-6 sm:grid-cols-[72px_1fr_auto]">
                <span className="font-mono text-[15px] text-ultra">{e.year}</span>
                <span>
                  <span className="disp block text-[22px] leading-snug">{e.title}</span>
                  {e.note && <span className="mt-1 block text-[15px] text-ink/75">{e.note}</span>}
                </span>
                <span className="text-[15px] text-ink/75">{e.place}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <FakeLink className="btn btn-line-l">Exhibition history</FakeLink>
            <FakeLink className="btn btn-line-l">Events & press</FakeLink>
          </div>
        </div>
        <div className="grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <figure className="m-0">
            <img src="/images/john-han-chang-lin-opening-vancouver.webp" alt="Visitors at an exhibition of John Han-Chang Lin's paintings in a Vancouver gallery" width={1000} height={667} loading="lazy" className="block aspect-[3/2] w-full object-cover" />
            <figcaption className="mt-2 text-[15px] text-ink/75">Opening night, Vancouver.</figcaption>
          </figure>
          <figure className="m-0 lg:ml-[22%]">
            <img src="/images/john-han-chang-lin-closing-reception-2024.webp" alt="Poster for John Lin's closing reception, June 16 2024, at Empty Wall Gallery, supporting the Pacific Autism Family Network" width={1000} height={1000} loading="lazy" className="block aspect-square w-full object-cover" />
            <figcaption className="mt-2 text-[15px] text-ink/75">Closing reception poster, June 2024.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ── CP custom: collector inquiry. Clicking "Available · inquire" on a painting fills in the work. ── */
function Inquiry() {
  const { state, send } = useContact();
  const [work, setWork] = useState("General correspondence");
  const sel = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const w = byId((e as CustomEvent<string>).detail);
      if (!w) return;
      setWork(w.title);
      document.getElementById("inquiry")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
      setTimeout(() => sel.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("inquire", on);
    return () => window.removeEventListener("inquire", on);
  }, []);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    void send({ ...d, message: `Regarding: ${work}\n\n${String(d["message"] ?? "")}` });
  };
  const options = ["General correspondence", "Exhibition opportunity", ...WORKS.filter((w) => w.available).map((w) => w.title)];
  const f = "mt-1.5 block h-[52px] w-full border border-ink/35 bg-[#F7F6F2] px-4 text-[17px] text-ink outline-none transition focus:border-ultra focus:shadow-[0_0_0_3px_rgba(36,71,143,.2)]";
  return (
    <section id="inquiry" className="relative scroll-mt-20 overflow-hidden bg-gesso pb-24 pt-24 lg:pb-32 lg:pt-32">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <p className="label m-0 text-ultra">Collector inquiry</p>
          <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Write to the <em className="text-ultra">studio</em>.</h2>
          <p className="mb-0 mt-5 text-[18px] text-ink/85">For acquisitions, exhibition opportunities or general correspondence, please contact the studio.</p>
          <p className="tc mb-0 mt-3 text-ink/80">如需作品收藏洽詢或展覽合作，請與我們聯繫。</p>
          <figure className="m-0 mt-10 hidden w-[min(340px,80%)] lg:block">
            <img src="/images/john-han-chang-lin-at-the-gallery.webp" alt="John Han-Chang Lin seated beside his artist statement in the gallery" width={667} height={1000} loading="lazy" className="block aspect-[4/5] w-full object-cover" />
          </figure>
        </div>
        <div className="border-t-4 border-ultra bg-[#FBFAF7] p-6 shadow-[0_30px_60px_-40px_rgba(18,22,25,.5)] sm:p-10">
          {state === "done" ? (
            <div role="status" className="grid min-h-[420px] content-center gap-4">
              <Signature className="h-auto w-[min(320px,80%)] text-ink" />
              <p className="disp m-0 text-[clamp(28px,3vw,40px)]">Thank you.</p>
              <p className="m-0 text-ink/85">Your note has reached the studio. You will hear back by email.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <label className="sm:col-span-2">Regarding
                <select ref={sel} name="regarding" value={work} onChange={(e) => setWork(e.target.value)} className={`${f} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%228%22><path d=%22M1 1l6 6 6-6%22 fill=%22none%22 stroke=%22%2317191B%22 stroke-width=%221.5%22/></svg>')] bg-[length:14px_8px] bg-[position:right_16px_center] bg-no-repeat pr-10`}>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>Name<input name="name" required maxLength={120} autoComplete="name" className={f} /></label>
              <label>Phone <span className="text-ink/70">(optional)</span><input name="phone" type="tel" maxLength={40} autoComplete="tel" className={f} /></label>
              <label className="sm:col-span-2">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={f} /></label>
              <label className="sm:col-span-2">Message<textarea name="message" required maxLength={4500} rows={5} className={`${f} !h-auto py-3`} /></label>
              <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="sm:col-span-2"><Magnetic strength={0.25}><button disabled={state === "sending"} className="btn btn-ultra min-w-[200px]">{state === "sending" ? "Sending…" : "Send inquiry"}</button></Magnetic></div>
              {state === "error" && <p role="alert" className="m-0 font-medium text-[#9B1C1C] sm:col-span-2">That didn't go through. Please try again in a moment.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <Layout>
      <HeroV2
        combo={COMBO}
        look={LOOK}
        slides={SLIDES}
        brand="John Han-Chang Lin"
        designedArt={<PourCanvas />}
        className="md:[&_[data-hero-title]]:!max-w-[14ch] max-md:[&_.pb-20]:!pb-3 max-sm:[&_[data-hero-in]>a+a]:hidden h-[max(500px,min(600px,calc(100svh-150px)))] md:h-[min(70svh,640px)] lg:h-[max(520px,min(80svh,750px,calc(100svh-184px)))]"
      />
      <div data-line className="relative">
        <PigmentLine />
        <Statement />
        <Process />
      </div>
      <Works />
      <About />
      <Exhibitions />
      <Inquiry />
    </Layout>
  );
}
