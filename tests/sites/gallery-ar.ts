// Gallery (RTL): the same components in Arabic, different direction. Fictional content.
import type { Site } from "./kit/types";

const img = (src: string, alt: string, width: number, height: number) => ({ src: `assets/${src}`, alt, width, height });

export default {
  lang: "ar",
  name: "مريم حسن",
  title: "مريم حسن، مصممة جرافيك",
  description: "معرض مكونات atelier باللغة العربية: افتتاحية بصورة، مشاريع، دراسة حالة، مهارات، اقتباس.",
  direction: {
    layout: "banded", head: "large", type: "kufi-modern", scale: "dramatic", density: 1,
    color: "tinted", hue: 30, images: "natural", radius: 2, motion: "lively", signature: "duotone-portrait",
  },
  nav: { kind: "nav-bar", links: [
    { label: "مشاريع", href: "#work" }, { label: "دراسة حالة", href: "#case" }, { label: "مهارات", href: "#skills" }, { label: "تواصل", href: "#contact" },
  ] },
  sections: [
    { kind: "intro-portrait", name: "مريم حسن", role: "مصممة جرافيك وخطاطة", imageSide: "start",
      headline: "أصمم هويات بصرية للمقاهي والمكتبات الصغيرة في القاهرة، وأرسم الحروف بيدي.",
      meta: "القاهرة. متاحة لمشاريع جديدة من يناير 2027.", image: img("portrait-photo.jpg", "مريم في مرسمها", 2000, 2600) },
    { kind: "work-feature", title: "مشاريع", items: [
      { title: "هوية مقهى الركن", year: "2026", kind: "هوية بصرية", width: "wide", align: "end", image: img("tea-bowls.jpg", "أكواب تحمل شعار المقهى", 2000, 1333), text: "شعار ولافتة وقائمة طعام لمقهى صغير في حي الزمالك." },
      { title: "ملصقات معرض الكتاب", year: "2025", kind: "ملصقات", width: "narrow", image: img("bird-drawings.jpg", "ملصقان بالحبر الأسود والأحمر", 2000, 1429), text: "سلسلة من ثلاثة ملصقات بخط يدوي." },
    ] },
    { kind: "work-case", id: "case", title: "دراسة حالة", items: [
      { title: "لافتة تُقرأ من بعيد", year: "2026", kind: "مشروع لمقهى الركن", summary: "كيف جعلنا اسم المقهى واضحاً من الجهة الأخرى من الشارع.",
        image: img("kiln-series.jpg", "اللافتة معلّقة فوق باب المقهى", 2000, 1250),
        parts: [
          { label: "السؤال", value: "الاسم القديم مكتوب بخط رفيع لا يُرى إلا من قرب." },
          { label: "ما فعلته", value: "رسمت ثلاث صيغ للحروف وجربتها مطبوعة بالحجم الحقيقي على الرصيف المقابل." },
          { label: "النتيجة", value: "اختار أصحاب المقهى الصيغة الأعرض، وعُلّقت اللافتة في مارس." },
        ] },
    ] },
    { kind: "skills-groups", title: "مهارات", style: "inline", groups: [
      { label: "التصميم", items: ["الهويات البصرية", "الملصقات", "الخط العربي اليدوي"] },
      { label: "البرامج", items: ["Illustrator", "InDesign", "Figma"] },
    ] },
    { kind: "quote-pull", quote: "فهمت مريم روح المكان قبل أن نشرح لها أي شيء.", by: "صاحبة مقهى الركن" },
    { kind: "contact-large", title: "تواصل", invite: "لمشاريع الهوية والملصقات، راسليني.",
      primary: { label: "mariam.hassan@example.com", href: "mailto:mariam.hassan@example.com" },
      links: [{ label: "Behance", href: "https://www.behance.net/example" }] },
  ],
} satisfies Site;
