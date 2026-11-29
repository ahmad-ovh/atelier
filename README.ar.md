<div dir="rtl">

# أتيليه (Atelier)

> حوّل مقابلة قصيرة بالذكاء الاصطناعي إلى موقع شخصي مصمم خصيصاً لك — بورتفوليو، استوديو إبداعي، صفحة هبوط مستقلة، أو موقع مقالات وأبحاث، دون كتابة سطر برمجي واحد.

[English](README.md)

يجمع **Atelier** بين مهارتين متكاملتين للذكاء الاصطناعي تنقلانك من محادثة عادية إلى موقع React متكامل يناسب نوع موقعك الفعلي:

1. **مخطِّط الموقع (`Website Planner`)** *(على Claude)* — يسألك جولتين سريعتين بأسلوب بسيط (أو يقرأ سيرتك الذاتية المرفوعة)، يحدّد نوع الموقع (`portfolio` أو `studio` أو `landing` أو `editorial` أو `creator`)، يكتب النصوص النهائية، ويسلّمك ملف `site-brief.md`.
2. **مصمِّم الموقع (`Website Designer`)** *(على Google Antigravity)* — يشغّل مولّد نظام التصميم المحلي (`KIT design`) لاختيار الألوان والخطوط والأنماط المناسبة لنوع موقعك، ويبني الصفحة بمكونات **shadcn/ui** و **Magic UI** و **Motion Primitives** دون قوالب مكررة.

| | |
|---|---|
| ![موقع مهندس أنظمة: نمط فاتح نظيف وشبكة مشاريع Bento](docs/screenshots/example-engineer-en.jpg) | ![موقع مهندس بنية تحتية: نمط داكن عميق بدون صور مع بطاقة تركيز وشبكة Bento](docs/screenshots/example-portfolio-dark.jpg) |
| ![استوديو تصوير معماري: نمط داكن عميق وصورة رئيسية عريضة دون زوائد تقنية](docs/screenshots/example-studio-dark.jpg) | ![استوديو رسم عربي: من اليمين إلى اليسار بلوحة فاتحة ولمسة زمردية](docs/screenshots/example-studio-ar.jpg) |
| ![صفحة هبوط مستقلة: عرض الخدمات وخطوات العمل والأسئلة المتكررة](docs/screenshots/example-landing-en.jpg) | ![ملف بحثي وأكاديمي: نمط داكن هادئ وتبويبات للأوراق العلمية](docs/screenshots/example-editorial-dark.jpg) |

*أمثلة مبنية لملفات تعريف افتراضية وصور تجريبية.*

## ما يمكنك بناؤه

يختار أمر `KIT design` تلقائياً أحد خمسة أنظمة تصميم شخصية تناسب هدفك:

- **بورتفوليو وباحث عن عمل (`portfolio`)** — واجهة مقسّمة، شبكة Bento للمشاريع، نوافذ دراسة حالة، وشريط مهارات.
- **استوديو فردي ومعرض أعمال (`studio`)** — ترويسة بسيطة وصور عريضة واضحة دون أي زوائد أو أيقونات تقنية.
- **صفحة هبوط مستقلة (`landing`)** — عرض واضح للخدمة أو المنتج، بطاقات الباقات، 3 خطوات للعمل، وأسئلة متكررة.
- **ملف أكاديمي ومقالات (`editorial`)** — تدرج طباعي هادئ وتبويبات للأبحاث والمنشورات والسيرة.
- **صفحة صانع محتوى أو منتجات (`creator`)** — عرض للأدوات الرقمية والنشرات البريدية.

## التنزيل

| الملف | الوظيفة |
|---|---|
| [website-planner.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner.zip) | مهارة المخطِّط — تُرفع إلى Claude (`Customize > Skills`) |
| [website-planner-prompt.txt](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner-prompt.txt) | نص المخطِّط للصق المباشر إذا لم تتوفر ميزة رفع المهارات |
| [my-website.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip) | مجلد مشروع جاهز وبداخله مهارة المصمِّم |
| [website-designer.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-designer.zip) | مهارة المصمِّم وحدها للتثبيت العام في Antigravity |

يقوم المصمِّم بتنزيل حزمة التصميم (`atelier-kit.zip`) والتحقق منها تلقائياً عند التشغيل الأول.

## البدء السريع

**المتطلبات:** تثبيت [Node.js](https://nodejs.org) (نسخة LTS) و [Google Antigravity](https://antigravity.google).

1. **خطّط لمحتواك** — في Claude فعّل *Code execution and file creation*، وارفع `website-planner.zip` (أو الصق `website-planner-prompt.txt`)، واكتب **«خطّط لموقعي الشخصي»**. ارفع سيرتك الذاتية أو أجب عن الجولتين، ثم نزّل `site-brief.md`.
2. **ابنِ موقعك** — فك ضغط `my-website.zip`، ضع `site-brief.md` في المجلد وصورك في `assets/`، افتح المجلد في Antigravity، واكتب `/website-designer`. اسمح بأمر الإعداد عند الطلب.
3. **انشر موقعك** — يجهّز Atelier ملف `publish-site.zip` مباشرة داخل مجلد مشروعك. افتح [Netlify Drop](https://app.netlify.com/drop) وسجّل الدخول مجاناً ثم اسحب `publish-site.zip` وأفلته في الصفحة ليصبح موقعك متاحاً خلال ثوانٍ.

الدليل الكامل: [دليل الاستخدام (AR)](docs/guide-ar.md) · [Step-by-step Guide (EN)](docs/guide-en.md)

## المميزات

- **تصميم حقيقي بعيد عن القوالب النمطية** — شبكات Bento غير متماثلة، نوافذ تفاعلية للمشاريع، تبويبات للخبرة والتعليم، وحركات دقيقة مدروسة.
- **دعم كامل للعربية (RTL) والإنجليزية** — اتجاه من اليمين إلى اليسار وخطوط عربية ولاتينية مختارة بعناية.
- **فحص تلقائي قبل النشر** — تحقق من الأنواع البرمجية، ضغط الصور وتعديل اتجاهها تلقائياً، توليد HTML مسبق للسرعة، وعرض قائمة بكل بريد أو رابط سيصبح عاماً.

## الترخيص

مرخص بموجب **Atelier Personal & Non-Commercial ShareAlike License** — انظر [LICENSE](LICENSE).

- **مجاني للاستخدام الشخصي:** متاح للاستخدام الشخصي والتعليمي وغير التجاري لبناء موقع شخصي لفرد واحد (لا يشمل مواقع الشركات أو الجهات التجارية).
- **المشاركة بالمثل والإشارة للمصدر:** أي تعديل أو اشتقاق منشور يجب أن يحمل نفس الترخيص تماماً مع الإشارة إلى `ahmad-ovh` وإلى المعدِّل.
- **الاستخدام التجاري:** يتطلب إذناً كتابياً مسبقاً وإشارة إلى `ahmad-ovh`.

المكتبات مفتوحة المصدر المضمنة تبقى تحت تراخيصها الأصلية، انظر [THIRD-PARTY.md](THIRD-PARTY.md).

</div>
