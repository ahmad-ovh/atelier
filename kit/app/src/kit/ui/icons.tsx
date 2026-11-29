// Four icons from Lucide (https://lucide.dev, ISC licence, (c) Lucide Contributors),
// inlined so the install does not pull the 35 MB lucide-react package.
// Icons are functional only (menu, close, external link); never decorative.
import type { SVGProps } from "react";

const base = (p: SVGProps<SVGSVGElement>) => ({
  xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: 24, height: 24, fill: "none",
  stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, ...p,
});
export const Menu = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M4 12h16" /><path d="M4 6h16" /><path d="M4 18h16" /></svg>
);
export const X = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);
export const ArrowUpRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
);
