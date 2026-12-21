// The client's logo, traced 1:1 from his signature file (src/lib/logo-paths.ts). Never redrawn.
import type { CSSProperties } from "react";
import { GALLERY, LOGO_H, LOGO_W, SIGNATURE } from "@/lib/logo-paths";

/** Full lockup: signature + "Gallery". animate = the signature writes itself in (header, loader). */
export function Logo({ className = "", animate = false, style, title = "John Han-Chang Lin Gallery" }: { className?: string; animate?: boolean; style?: CSSProperties; title?: string }) {
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className={className} style={style} role="img" aria-label={title}>
      <g className={`sig-ink ${animate ? "sig-write" : ""}`} fill="currentColor" fillRule="evenodd">
        {SIGNATURE.map((d, i) => <path key={i} d={d} />)}
      </g>
      <path className={animate ? "sig-gal" : ""} d={GALLERY} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Signature only (no "Gallery"): the motif used as giant backgrounds. */
export function Signature({ className = "", style, stroke, fill = "currentColor", strokeWidth = 2, pathRef }: { className?: string; style?: CSSProperties; stroke?: string; fill?: string; strokeWidth?: number; pathRef?: (el: SVGPathElement | null, i: number) => void }) {
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className={className} style={style} aria-hidden>
      <g fill={fill} fillRule="evenodd" stroke={stroke} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke">
        {SIGNATURE.map((d, i) => <path key={i} d={d} ref={pathRef ? (el) => pathRef(el, i) : undefined} vectorEffect="non-scaling-stroke" />)}
      </g>
    </svg>
  );
}
