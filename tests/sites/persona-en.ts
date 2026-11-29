// Persona A (fictional): built from docs/examples/site-brief-en.md following the Designer skill.
import type { Site } from "./kit/types";

export default {
  lang: "en",
  name: "Ines Calder",
  title: "Ines Calder, potter and illustrator",
  description: "Everyday pots and canal bird drawings by Ines Calder, a ceramics student in Leeds. Taking commissions now.",
  direction: {
    layout: "column", head: "large", type: "workshop", scale: "dramatic", density: 1.2,
    color: "deep", hue: 55, images: "natural", radius: 4, motion: "lively", signature: "marked-phrase",
  },
  mark: "underline",
  nav: { kind: "nav-bar", links: [
    { label: "Work", href: "#work" }, { label: "Commissions", href: "#services" }, { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" }, { label: "Contact", href: "#contact" },
  ] },
  sections: [
    { kind: "intro-banner", name: "Ines Calder", caption: "Kiln Series, wood-fired stoneware with ash glaze, 2025",
      headline: "I make everyday pots meant to be *used, chipped and loved*, and I draw the birds on the canal.",
      image: { src: "assets/kiln-series.jpg", alt: "Three ash-glazed stoneware bowls on a wooden plank", width: 2000, height: 1250 } },
    { kind: "work-mosaic", title: "Work", items: [
      { title: "Tea bowls", year: "2025", kind: "Commission of 24 bowls for a tea shop in Leeds", size: "big", image: { src: "assets/tea-bowls.jpg", alt: "Three tea bowls in pale, green and amber glazes", width: 2000, height: 1333 } },
      { title: "Degree show jug", year: "2026", kind: "Stoneware", size: "tall", image: { src: "assets/jug.jpg", alt: "A tall pale jug against a grey wall", width: 1429, height: 2000 } },
      { title: "Market Plates", year: "2024", kind: "Earthenware, cobalt slip", image: { src: "assets/market-plates.jpg", alt: "A cobalt-slipped plate seen from above", width: 2000, height: 2000 } },
      { title: "Canal birds", year: "2024–2026", kind: "Pen and ink, prints", size: "full", image: { src: "assets/bird-drawings.jpg", alt: "Ink drawings of a moorhen and a robin on white paper", width: 2000, height: 1429 } },
    ] },
    { kind: "offer-list", id: "services", title: "Commissions", note: "For cafes, shops and anyone who wants something made by hand.", items: [
      { name: "Small runs of tableware", text: "Cups, bowls and plates for cafes and shops, made in batches that still look handmade." },
      { name: "One-off pieces", text: "Jugs, serving bowls and gifts made to your brief." },
      { name: "Bird illustrations", text: "Pen drawings for packaging, menus or prints." },
    ] },
    { kind: "about-facts", title: "About",
      image: { src: "assets/portrait-photo.jpg", alt: "Ines Calder in the studio", width: 2000, height: 2600 },
      facts: [
        { label: "Based in", value: "Leeds" }, { label: "Studying", value: "Ceramics, final year" },
        { label: "Works in", value: "Stoneware, earthenware, pen and ink" }, { label: "Available", value: "Commissions now, studio work from July 2026" },
      ],
      paragraphs: [
        "I am in my final year of a ceramics degree in Leeds. Most days I am at the wheel; in the evenings I walk the canal and draw the birds.",
        "I like pots that get used every day. I sold my first plates from a market stall, and I still learn the most from what people say when they pick a cup up.",
      ] },
    { kind: "cv-ledger", id: "experience", title: "Experience", items: [
      { role: "Weekend studio assistant", org: "Northern Clay Studio, Leeds", start: "2024", note: "Loading and firing kilns, and teaching children's taster sessions." },
      { role: "Market stall", org: "Kirkgate Market, Leeds", start: "2023", end: "2024", note: "Selling my own tableware every Saturday." },
    ] },
    { kind: "contact-large", title: "Contact", size: "huge", invite: "Commissions, studio work and collaborations: write to me.",
      primary: { label: "ines.calder@example.com", href: "mailto:ines.calder@example.com" },
      links: [{ label: "Instagram", href: "https://instagram.com/example.ines.clay" }] },
  ],
} satisfies Site;
