# UI & Motion Components (shadcn/ui + Magic UI + Lucide)

All components below are pre-installed in `src/components/` and automatically inherit your `--pk-*` theme tokens (`ground`, `surface`, `ink`, `ink-soft`, `line`, `accent`, `on-accent`) and RTL direction.

## Quick Imports

```tsx
import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./components/ui/dialog";
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "./components/ui/sheet";
import { Separator } from "./components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "./components/ui/avatar";
import { BentoGrid, BentoCard } from "./components/magic/bento-grid";
import { BlurFade } from "./components/magic/blur-fade";
import { BorderBeam } from "./components/magic/border-beam";
import { Dock, DockIcon } from "./components/magic/dock";
import { Marquee } from "./components/magic/marquee";
import { NumberTicker } from "./components/magic/number-ticker";
import { TextAnimate } from "./components/magic/text-animate";
import { Spotlight } from "./components/motion/spotlight";
import { AnimatedBackground } from "./components/motion/animated-background";
import { Magnetic } from "./components/motion/magnetic";
import { Tilt } from "./components/motion/tilt";
import { GridPattern } from "./components/motion/grid-pattern";
import { ArrowUpRight, Mail, Github, Linkedin, Terminal, Layers, Code2, Menu } from "./components/ui/icons";
```

## Exact Component Props

- `Button`: `variant?: "default" | "accent" | "outline" | "secondary" | "ghost" | "link"`, `size?: "default" | "sm" | "lg" | "icon"`, `asChild?: boolean`
- `Badge`: `variant?: "default" | "secondary" | "accent" | "outline"`
- `BentoGrid`: `<BentoGrid className="...">{children}</BentoGrid>` (3-col responsive grid; give featured card `className="md:col-span-2"`)
- `BentoCard`: `{ name: string; description: string; meta?: string; tags?: string[]; cta?: string; href?: string; onClick?: () => void; icon?: ReactNode; background?: ReactNode; className?: string }`
- `Tabs`: `<Tabs defaultValue="exp"><TabsList><TabsTrigger value="exp">Experience</TabsTrigger></TabsList><TabsContent value="exp">...</TabsContent></Tabs>`
- `Dialog` (controlled): `<Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}><DialogContent><DialogHeader><DialogTitle>...</DialogTitle><DialogDescription>...</DialogDescription></DialogHeader>...</DialogContent></Dialog>`
- `BlurFade`: `{ delay?: number; duration?: number; yOffset?: number; className?: string }`
- `BorderBeam`: `<div className="relative overflow-hidden rounded-xl"><BorderBeam size={200} duration={10} />...</div>`
- `Marquee`: `<Marquee pauseOnHover reverse={false}>{items}</Marquee>`
- `Dock` + `DockIcon`: `<Dock><DockIcon href="#projects" label="Projects"><Layers className="size-4" /></DockIcon></Dock>`
- `NumberTicker`: `<NumberTicker value={420} suffix="k" prefix="#" />`
- `TextAnimate`: `<TextAnimate delay={0.05}>Plain string headline</TextAnimate>`
- `Spotlight` (`./components/motion/spotlight`): `<div className="relative overflow-hidden rounded-xl"><Spotlight size={240} />...</div>` — cursor-tracking accent glow on cards
- `AnimatedBackground` (`./components/motion/animated-background`): `<AnimatedBackground defaultValue="all">{items.map(i => <button data-id={i}>...</button>)}</AnimatedBackground>` — sliding hover/active pill
- `Magnetic` (`./components/motion/magnetic`): `<Magnetic><Button>...</Button></Magnetic>` — subtle spring pull on primary CTAs
- `Tilt` (`./components/motion/tilt`): `<Tilt rotationFactor={6}>...</Tilt>` — subtle 3D perspective tilt on featured cards/portraits
- `GridPattern` (`./components/motion/grid-pattern`): `<GridPattern width={28} height={28} />` — clean architectural grid backdrop for hero or no-photo cards
- `icons`: `ArrowUpRight`, `ArrowRight`, `ChevronDown`, `ChevronRight`, `Menu`, `X`, `Mail`, `Globe`, `ExternalLink`, `MapPin`, `Calendar`, `Briefcase`, `GraduationCap`, `Code2`, `Layers`, `Terminal`, `FileText`, `Download`, `Copy`, `Check`, `Eye`, `Github`, `Linkedin`

## No-Photo Bento Pattern

When the brief has no project photos (`M0` or `M1`), never leave cards blank or use fake stock URLs. Instead:
1. Use a featured `md:col-span-2` `BentoCard` with `BorderBeam` + a subtle `background` made of monospace metrics, a mini terminal/code snippet block, or a clean CSS dot/grid pattern (`bg-[radial-gradient(var(--pk-line)_1px,transparent_1px)] [background-size:16px_16px]`).
2. Pair `NumberTicker` stats, `Badge` tags, and a `Dialog` case-study modal so the card still has depth and interaction.

## Anti-AI-Slop & Layout Rules

- Run `KIT design` first to generate `MASTER.md`, then read **only** the matching block IDs in `.kit/docs/patterns.md` and compose them cleanly in `website/src/App.tsx`.
- **No overlapping `BentoCard` backgrounds:** `BentoCard` places `meta` at the top-end corner. Keep `background` visuals subtle (e.g. `GridPattern` or a gradient-faded photo) or aligned at `bottom-4` so they never collide with `meta`.
- **Valid nav anchors:** Only point `<nav>` `#anchor` links to top-level `<section id="...">` elements—never to elements inside inactive `<TabsContent>` (which aren't in the SSR DOM).
- Never use purple/indigo-to-cyan gradients, neon glows, or generic 3-column icon-box grids.
- Keep `src/site.ts` populated with `lang`, `name`, `title`, `description`, `direction`, and `nav` so `headHtml()` automatically loads Google Fonts, sets RTL/LTR, and injects `--pk-*` theme variables.
