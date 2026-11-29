// Gallery (LTR): renders the components the persona builds do not use. Fictional content.
import type { Site } from "./kit/types";

const img = (src: string, alt: string, width: number, height: number) => ({ src: `assets/${src}`, alt, width, height });

export default {
  lang: "en",
  name: "Theo Marsh",
  title: "Theo Marsh, structural engineering student",
  description: "Gallery of atelier components: statement intro, features, case study, skills, quote.",
  direction: {
    layout: "offset", head: "margin", type: "engineered", scale: "confident", density: 1,
    color: "field", hue: 255, images: "mono", radius: 0, motion: "quiet", signature: "colour-band",
  },
  nav: { kind: "nav-bar", sticky: true, links: [
    { label: "Projects", href: "#work" }, { label: "Case study", href: "#case" }, { label: "Skills", href: "#skills" }, { label: "Contact", href: "#contact" },
  ] },
  sections: [
    { kind: "intro-statement", name: "Theo Marsh", role: "Structural engineering, final year", size: "xxl", align: "offset",
      headline: "I design small bridges and the *drainage that keeps them standing*.",
      subline: "MEng student looking for a graduate role in bridge design.", meta: "Bristol. Available from September 2026." },
    { kind: "work-feature", title: "Projects", items: [
      { title: "Footbridge over the Frome", year: "2025", kind: "Group design project, lead on drainage", width: "full", image: img("kiln-series.jpg", "Model of a timber footbridge", 2000, 1250), text: "A 24 m timber footbridge designed with four classmates. I sized the deck drainage and wrote the maintenance plan.", link: { label: "Read the report", href: "https://example.com/report" } },
      { title: "Culvert survey", year: "2024", kind: "Summer placement", width: "narrow", align: "end", image: img("tea-bowls.jpg", "Three survey markers on a riverbank", 2000, 1333), text: "Surveyed twelve culverts and logged their condition for the council." },
      { title: "Load test rig", year: "2023", kind: "Lab project", width: "wide", image: img("market-plates.jpg", "Steel test rig seen from above", 2000, 2000), text: "Built a small rig to test glued timber joints." },
    ] },
    { kind: "work-case", id: "case", title: "Case study", items: [
      { title: "Keeping a footbridge dry", year: "2025", kind: "MEng group project", summary: "How we stopped water from pooling on a flat timber deck without adding steel.",
        image: img("bird-drawings.jpg", "Drawing of the deck drainage detail", 2000, 1429),
        parts: [
          { label: "The question", value: "A flat deck looked clean but held water after rain, which rots timber within a few years." },
          { label: "What I did", value: "Modelled run-off for three cross-falls and drew a slotted edge detail the workshop could build." },
          { label: "Result", value: "The chosen 2% fall cleared test water in under a minute on the model." },
        ],
        extra: [img("jug.jpg", "Close-up of the slotted edge", 1429, 2000), img("tea-bowls.jpg", "Test water on the deck model", 2000, 1333)] },
    ] },
    { kind: "skills-groups", title: "Skills", style: "columns", groups: [
      { label: "Design", items: ["Eurocode 5", "Hand calculations", "Drainage design"] },
      { label: "Software", items: ["Robot Structural Analysis", "AutoCAD", "Python"] },
      { label: "Languages", items: ["English (native)", "Polish (fluent)"] },
    ] },
    { kind: "quote-pull", band: "accent", quote: "Theo asked the question nobody else asked: where does the water go?", by: "Project supervisor, 2025" },
    { kind: "contact-split", title: "Contact", invite: "Graduate roles and placements in bridge design.", channels: [
      { label: "Email", value: "theo.marsh@example.com", href: "mailto:theo.marsh@example.com" },
      { label: "LinkedIn", value: "linkedin.com/in/example-theo", href: "https://www.linkedin.com/in/example-theo" },
    ] },
  ],
} satisfies Site;
