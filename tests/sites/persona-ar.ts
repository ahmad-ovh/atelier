// Persona B (fictional): built from docs/examples/site-brief-ar.md following the Designer skill.
import type { Site } from "./kit/types";

export default {
  lang: "ar",
  name: "سلمى العطار",
  title: "سلمى العطار، باحثة في سياسات المياه",
  description: "سلمى العطار، طالبة ماجستير في السياسات العامة تدرس تسعير المياه وعدالة توزيعها. متاحة لوظائف مساعدة باحث وللدكتوراه.",
  direction: {
    layout: "rail", head: "quiet", type: "manuscript", scale: "restrained", density: 0.85,
    color: "tinted", hue: 185, images: "natural", radius: 0, motion: "none", signature: "marked-phrase",
  },
  nav: {
    kind: "nav-rail", role: "باحثة في سياسات المياه",
    contact: { label: "salma.attar@example.com", href: "mailto:salma.attar@example.com" },
    links: [
      { label: "نبذة", href: "#about" }, { label: "أبحاث ومشاريع", href: "#work" }, { label: "منشورات", href: "#writing" },
      { label: "الخبرة والتعليم", href: "#experience" }, { label: "تواصل", href: "#contact" },
    ],
  },
  sections: [
    { kind: "intro-index", name: "سلمى العطار",
      headline: "أدرس كيف تُسعَّر المياه ومن يدفع ثمن ندرتها، لأن *العدالة في الماء* تبدأ من التفاصيل.",
      facts: [
        { label: "الدراسة", value: "ماجستير في السياسات العامة" }, { label: "التخصص", value: "سياسات المياه" },
        { label: "متاحة", value: "لوظائف مساعدة باحث، وللدكتوراه من خريف 2026" },
      ] },
    { kind: "about-prose", title: "نبذة", pull: "لماذا تدفع الأحياء الفقيرة أحياناً ثمناً أعلى للمتر المكعب؟", paragraphs: [
      "بدأ اهتمامي بالمياه من سؤال بسيط: لماذا تدفع الأحياء الفقيرة أحياناً ثمناً أعلى للمتر المكعب؟ قادني هذا السؤال من دراسة العلوم السياسية إلى ماجستير السياسات العامة.",
      "أعمل اليوم على رسالة عن تسعير المياه في المدن المتوسطة، وأجمع بين قراءة الأرقام والاستماع إلى الناس في الميدان.",
    ] },
    { kind: "work-index", title: "أبحاث ومشاريع", items: [
      { title: "تسعير المياه في المدن المتوسطة", year: "2025–2026", kind: "رسالة الماجستير", text: "مقارنة بين أنظمة التعرفة في ثلاث مدن، وأثرها على الأسر ذات الدخل المحدود." },
      { title: "خريطة آبار المزارعين", year: "2024", kind: "مشروع ميداني", text: "مقابلات مع أربعين مزارعاً، وخريطة لمواقع الآبار، وتقرير قُدِّم إلى البلدية." },
      { title: "إعادة استخدام المياه الرمادية", year: "2024", kind: "ملخص سياسات", text: "ملخص يقترح خطوات عملية لإعادة استخدام المياه الرمادية في المباني السكنية." },
    ] },
    { kind: "entries-list", id: "writing", title: "منشورات", size: "large", items: [
      { title: "المياه الرمادية في المساكن الصغيرة", source: "المؤتمر الإقليمي للسياسات البيئية", year: "2025", note: "ورقة مؤتمر" },
      { title: "من يدفع ثمن الجفاف؟", source: "مدونة سياسات", year: "2025" },
      { title: "إعادة استخدام المياه الرمادية: خطوات أولى", source: "ملخص سياسات", year: "2024" },
    ] },
    { kind: "cv-split", id: "experience", title: "الخبرة والتعليم", groups: [
      { label: "الخبرة", items: [
        { role: "متدربة بحثية", org: "مركز دراسات المياه", start: "2024", end: "2025" },
        { role: "مساعدة تدريس", org: "قسم العلوم السياسية", start: "2023", end: "2024" },
      ] },
      { label: "التعليم", items: [
        { role: "ماجستير في السياسات العامة", org: "كلية السياسات العامة", start: "2024", end: "2026" },
        { role: "بكالوريوس في العلوم السياسية", org: "قسم العلوم السياسية", start: "2019", end: "2023" },
      ] },
    ] },
    { kind: "contact-split", title: "تواصل", invite: "يسعدني الحديث عن فرص البحث والدكتوراه.", channels: [
      { label: "البريد", value: "salma.attar@example.com", href: "mailto:salma.attar@example.com" },
      { label: "لينكدإن", value: "linkedin.com/in/example-salma", href: "https://www.linkedin.com/in/example-salma" },
      { label: "Google Scholar", value: "الملف البحثي", href: "https://scholar.google.com/citations?user=example" },
    ] },
  ],
} satisfies Site;
