// Hero slide 1 art (B custom "the tilted canvas"): a primed canvas that leans toward the cursor.
// Pigment is poured on it and runs downhill, exactly as the artist works: prepare, tilt, wait.
// Press (or tap) on the canvas to pour; the six pigment sets are his own colour families.
import { useEffect, useRef, useState } from "react";
import { PIGMENTS } from "@/lib/facts";

const PRIMER = "#F3F1EB";
type P = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; max: number; c: string; w: number };

const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function PourCanvas({ active = true }: { active?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [pig, setPig] = useState(0);
  const [picked, setPicked] = useState(false);
  const [tilt, setTilt] = useState(0);
  const pigRef = useRef(0);
  pigRef.current = pig;
  const activeRef = useRef(active);
  activeRef.current = active;

  // auto-cycle the pigment until the visitor picks one
  useEffect(() => {
    if (picked || reduce()) return;
    const t = setInterval(() => setPig((p) => (p + 1) % PIGMENTS.length), 9000);
    return () => clearInterval(t);
  }, [picked]);

  useEffect(() => {
    const canvas = cv.current, st = stage.current, bd = board.current;
    if (!canvas || !st || !bd) return;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const still = reduce();
    const small = window.innerWidth < 768;
    let W = 0, H = 0, dpr = 1;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = PRIMER; ctx.fillRect(0, 0, W, H);
    };
    size();

    const ps: P[] = [];
    const MAX = small ? 500 : 1100;
    // tilt state (degrees) and gravity on the canvas plane
    let tx = 0, ty = 0, cx = 0, cy = 0; // target / current tilt
    let lastMove = 0, t = 0, frame = 0;
    const pour = { x: 0.3, y: 0.25, on: true, user: false, next: 0 };

    const spawn = (x: number, y: number, n: number) => {
      const cols = PIGMENTS[pigRef.current]!.colors;
      for (let k = 0; k < n && ps.length < MAX; k++) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * (small ? 10 : 22);
        const q = Math.random();
        const c = cols[q < 0.06 ? 0 : q < 0.42 ? 1 : q < 0.76 ? 2 : 3]!;
        const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r;
        const max = 120 + Math.random() * 220;
        const sp = 0.6 + Math.random() * 1.4;
        ps.push({ x: X, y: Y, px: X, py: Y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: max, max, c, w: (small ? 3 : 5) + Math.random() * (small ? 7 : 14) });
      }
    };

    const step = () => {
      t += 0.016;
      // gravity points "downhill": toward the side of the canvas that leans away (the cursor side)
      const gx = Math.sin((cx * Math.PI) / 180) * 0.14, gy = Math.sin((cy * Math.PI) / 180) * 0.14 + 0.02;
      if (pour.on) spawn(pour.x * W, pour.y * H, small ? 4 : 7);
      ctx.lineCap = "round";
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]!;
        const n = Math.sin(p.x * 0.012 + t * 0.6) * Math.cos(p.y * 0.015 - t * 0.4) + Math.sin((p.x - p.y) * 0.006 + t * 0.2);
        p.vx += gx + Math.cos(n * 3.1) * 0.06;
        p.vy += gy + Math.sin(n * 3.1) * 0.06;
        p.vx *= 0.94; p.vy *= 0.94;
        p.px = p.x; p.py = p.y; p.x += p.vx; p.y += p.vy;
        p.life -= 1;
        const k = p.life / p.max;
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 0.085 * Math.min(1, k * 2.2);
        ctx.strokeStyle = p.c;
        ctx.lineWidth = p.w * (0.35 + k * 0.65);
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        if (Math.random() < 0.008) { // cells: little rings of lighter paint, like the lacing in a pour
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = 0.5; ctx.fillStyle = "#FBFAF6";
          ctx.beginPath(); ctx.arc(p.x, p.y, 0.6 + Math.random() * 2.6, 0, Math.PI * 2); ctx.fill();
        }
        if (p.life <= 0 || p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) ps.splice(i, 1);
      }
      // drying: the oldest layers slowly settle back toward the primer
      if (++frame % 24 === 0) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.03; ctx.fillStyle = PRIMER; ctx.fillRect(0, 0, W, H); }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    };

    const autopilot = (now: number) => {
      if (pour.user) return;
      if (now > pour.next) {
        pour.on = !pour.on || Math.random() < 0.6;
        pour.x = 0.15 + Math.random() * 0.7; pour.y = 0.12 + Math.random() * 0.5;
        pour.next = now + (pour.on ? 1400 + Math.random() * 1400 : 500 + Math.random() * 700);
      }
      if (now - lastMove > 2500) { tx = Math.sin(now / 2600) * 11; ty = Math.cos(now / 3400) * 8 + 4; }
    };

    // first coat: the canvas is never blank on arrival
    pour.on = true;
    for (let s = 0; s < (still ? 520 : 200); s++) {
      if (s % 60 === 0) { pour.x = 0.15 + Math.random() * 0.7; pour.y = 0.12 + Math.random() * 0.45; cx = (Math.random() - 0.5) * 18; cy = Math.random() * 10; }
      step();
    }
    if (still) { pour.on = false; for (let s = 0; s < 260; s++) step(); return; }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = st.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      tx = Math.max(-1, Math.min(1, dx)) * 16; ty = Math.max(-1, Math.min(1, dy)) * 12 + 3;
      lastMove = performance.now();
      if (pour.user) { const b = canvas.getBoundingClientRect(); pour.x = (e.clientX - b.left) / b.width; pour.y = (e.clientY - b.top) / b.height; }
    };
    const onDown = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) return;
      if ((e.target as Element).closest("a, button")) return;
      pour.user = true; pour.on = true;
      pour.x = (e.clientX - b.left) / b.width; pour.y = (e.clientY - b.top) / b.height;
      lastMove = performance.now();
    };
    const onUp = () => { if (pour.user) { pour.user = false; pour.on = false; pour.next = performance.now() + 1800; } };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    const ro = new ResizeObserver(() => size());
    ro.observe(canvas);

    let raf = 0, visible = true, lastTilt = 0;
    const io = new IntersectionObserver(([en]) => { visible = !!en?.isIntersecting; }, { threshold: 0.05 });
    io.observe(st);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || !activeRef.current) return;
      autopilot(now);
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      bd.style.transform = `rotateY(${cx.toFixed(2)}deg) rotateX(${(-cy).toFixed(2)}deg)`;
      step(); if (!small) step();
      if (now - lastTilt > 250) { lastTilt = now; setTilt(Math.round(Math.hypot(cx, cy))); }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cur = PIGMENTS[pig]!;

  return (
    <div ref={stage} className="pointer-events-none absolute inset-0">
      {/* soft studio light behind the canvas */}
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 70% at 74% 46%, rgba(111,168,220,.10), transparent 70%)" }} />
      <div className="absolute max-md:left-5 max-md:right-5 max-md:top-3 max-md:flex max-md:items-start max-md:gap-4 md:right-[max(40px,calc((100vw-1320px)/2+40px))] md:top-1/2 md:w-[min(34vw,560px)] md:-translate-y-[54%] lg:w-[min(40vw,600px)]" style={{ perspective: "1100px" }}>
        <div ref={board} className="relative max-md:h-[128px] max-md:w-[min(200px,52vw)] max-md:shrink-0 md:aspect-[4/3] md:w-full" style={{ transformStyle: "preserve-3d", transition: "none" }}>
          {/* stretched canvas: primed face with a visible side edge and a shadow on the wall */}
          <div aria-hidden className="absolute inset-0 translate-y-[14px] blur-[18px]" style={{ background: "rgba(0,0,0,.55)", transform: "translateZ(-30px) translateY(18px)" }} />
          <canvas ref={cv} data-protect className="pointer-events-auto relative block h-full w-full cursor-crosshair touch-none" style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,.05), 0 0 0 1px rgba(255,255,255,.08)" }} aria-label={`A canvas being poured with ${cur.cat} pigments. Press on it to pour.`} role="img" />
          <div aria-hidden className="absolute inset-y-0 -right-[10px] w-[10px] origin-left" style={{ background: "linear-gradient(90deg,#d9d5cb,#bdb8ad)", transform: "rotateY(90deg)" }} />
        </div>
        <div className="pointer-events-auto mt-4 flex items-center gap-3 max-md:mt-0 md:justify-between">
          <div role="radiogroup" aria-label="Pigment" className="flex gap-0.5 max-md:grid max-md:grid-cols-3 max-md:gap-0">
            {PIGMENTS.map((p, i) => (
              <button key={p.cat} type="button" role="radio" aria-checked={i === pig} aria-label={`${p.cat} ${p.zh}`} title={p.cat} onClick={() => { setPig(i); setPicked(true); }} className="grid h-11 w-11 place-items-center max-md:h-10 max-md:w-10">
                <span className="block h-6 w-6 rounded-full transition-transform" style={{ background: `conic-gradient(${p.colors[0]}, ${p.colors[1]}, ${p.colors[2]}, ${p.colors[3]}, ${p.colors[0]})`, transform: i === pig ? "scale(1.18)" : "scale(1)", boxShadow: i === pig ? "0 0 0 2px #121619, 0 0 0 3.5px #EDEBE5" : "none" }} />
              </button>
            ))}
          </div>
          <p className="m-0 hidden text-[14px] text-paper/80 md:block" aria-live="polite">
            <span className="text-paper">{cur.cat}</span> <span className="tc">{cur.zh}</span> · tilt {tilt}°
          </p>
        </div>
      </div>
    </div>
  );
}
