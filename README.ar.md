<div dir="rtl">

# أتيليه (Atelier)

> حوّل محادثة قصيرة بالذكاء الاصطناعي إلى موقع شخصي مصمّم خصيصاً لك — بورتفوليو، استوديو فردي، صفحة خدمات مستقلة، أو ملف بحثي — دون كتابة سطر برمجي واحد.

[English](README.md)

يساعدك **Atelier** على إطلاق موقعك في ثلاث خطوات واضحة: أجب عن أسئلة بسيطة في Claude لتجهيز نصوصك، ثم افتح المجلد في Google Antigravity ليبني الموقع تلقائياً على جهازك، وأخيراً اسحب ملفاً مضغوطاً واحداً إلى Netlify Drop ليصبح موقعك متاحاً على الإنترنت مجاناً.

| | |
|---|---|
| ![موقع مهندس أنظمة: نمط فاتح نظيف وشبكة مشاريع Bento](docs/screenshots/example-engineer-en.jpg) | ![موقع مهندس بنية تحتية: نمط داكن عميق بدون صور مع بطاقة تركيز وشبكة Bento](docs/screenshots/example-portfolio-dark.jpg) |
| ![استوديو تصوير معماري: نمط داكن عميق وصورة رئيسية عريضة دون زوائد تقنية](docs/screenshots/example-studio-dark.jpg) | ![استوديو رسم عربي: من اليمين إلى اليسار بلوحة فاتحة ولمسة زمردية](docs/screenshots/example-studio-ar.jpg) |
| ![صفحة هبوط مستقلة: عرض الخدمات وخطوات العمل والأسئلة المتكررة](docs/screenshots/example-landing-en.jpg) | ![ملف بحثي وأكاديمي: نمط داكن هادئ وتبويبات للأوراق العلمية](docs/screenshots/example-editorial-dark.jpg) |

*أمثلة مبنية لملفات تعريف افتراضية وصور تجريبية.*

## التنزيل

[تصفح كل الملفات في صفحة أحدث إصدار](https://github.com/ahmad-ovh/atelier/releases/latest) أو نزّل ما تحتاجه مباشرة:

| الملف | الوظيفة |
|---|---|
| [website-planner.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner.zip) | **الخطوة 1 (Claude):** ارفعه في Claude (`Customize > Skills`) لتخطيط نصوص موقعك. |
| [website-planner-prompt.txt](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner-prompt.txt) | **بديل الخطوة 1:** نص للصق المباشر في محادثة Claude إذا لم يتوفر رفع المهارات. |
| [my-website.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip) | **الخطوة 2 (Antigravity):** مجلد مشروع جاهز وبداخله مهارة المصمِّم *(الأسهل لمعظم المستخدمين)*. |
| [website-designer.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-designer.zip) | **اختياري:** مهارة المصمِّم وحدها إذا أردت تثبيتها بشكل عام في Antigravity. |
| [atelier-kit.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/atelier-kit.zip) | **تلقائي / دون إنترنت:** ينزّله المصمِّم تلقائياً عند التشغيل الأول؛ نزّله يدوياً فقط إذا كان اتصالك بطيئاً أو مقيداً ([دليل الإعداد دون إنترنت](docs/offline-setup.md)). |

## البدء السريع (3 خطوات سهلة)

**قبل أن تبدأ:** تحتاج فقط إلى حساب شخصي مجاني في [Claude](https://claude.ai) وتطبيق [Google Antigravity](https://antigravity.google)، مع تثبيت [Node.js (نسخة LTS)](https://nodejs.org) بالخيارات الافتراضية.

1. **خطّط لمحتواك** — في Claude فعّل خيار *Code execution and file creation*، وارفع `website-planner.zip` (أو الصق `website-planner-prompt.txt`)، واكتب **«خطّط لموقعي الشخصي»**. ارفع سيرتك الذاتية أو أجب عن جولتين من الأسئلة البسيطة، ثم نزّل `site-brief.md`.
2. **ابنِ موقعك** — فك ضغط `my-website.zip`، وضع `site-brief.md` داخل المجلد وصورك داخل `assets/`، ثم افتح المجلد في Antigravity واكتب `/website-designer`. اضغط **Allow / Accept** عند طلب السماح بأمر الإعداد.
3. **انشر موقعك خلال ثوانٍ** — يجهّز Atelier ملف **`publish-site.zip`** مباشرة داخل مجلد مشروعك. افتح [Netlify Drop](https://app.netlify.com/drop) (أو `https://netlify.app/go`) وسجّل الدخول مجاناً، ثم اسحب `publish-site.zip` وأفلته في الصفحة.

تريد شرحاً مفصلاً خطوة بخطوة؟ اقرأ **[دليل الاستخدام الكامل (العربية)](docs/guide-ar.md)** · **[Full Step-by-Step Guide (EN)](docs/guide-en.md)** · **[الإعداد على شبكة بطيئة أو دون إنترنت](docs/offline-setup.md)**

## ما يمكنك بناؤه

يشكّل Atelier موقعك حسب طبيعة عملك بدلاً من حشر الجميع في قالب واحد:

- **بورتفوليو وباحث عن عمل** — إبراز المشاريع في بطاقات Bento، ونوافذ دراسة الحالة، وسجل الخبرات.
- **استوديو فردي ومعرض أعمال** — صور عريضة واضحة مع تكبير مريح للصور دون أي زوائد تقنية.
- **صفحة هبوط مستقلة** — عرض واضح للخدمة، بطاقات الباقات، 3 خطوات للعمل، وأسئلة متكررة.
- **ملف أكاديمي ومقالات** — قراءة مريحة وهادئة مع تبويبات للأوراق العلمية والمحاضرات والسيرة.
- **صفحة صانع محتوى أو منتجات** — إبراز النشرات البريدية والأدوات والروابط الشخصية في مكان واحد.

## لماذا Atelier

- **تصميم حقيقي بعيد عن القوالب المكررة** — يختار ألواناً مريحة وعالية التباين وخطوطاً وتخطيطات تناسب تخصصك تلقائياً.
- **دعم كامل للعربية (RTL) والإنجليزية** — اتجاه صحيح من اليمين إلى اليسار مع خطوط عربية ولاتينية متناسقة.
- **فحص وخصوصية مدمجة** — يضغط الصور الكبيرة تلقائياً ويصلح اتجاهها، ويعرض عليك قبل النشر قائمة بكل بريد إلكتروني أو رابط أو ملف سيصبح عاماً. *(يستخدم داخلياً: React و TypeScript و Tailwind CSS و shadcn/ui و Magic UI و Motion Primitives.)*

## الترخيص

مرخص بموجب **Atelier Personal & Non-Commercial ShareAlike License** — انظر [LICENSE](LICENSE).

- **مجاني للاستخدام الشخصي:** متاح للاستخدام الشخصي والتعليمي وغير التجاري لبناء موقع شخصي لفرد واحد (لا يشمل مواقع الشركات أو الجهات التجارية).
- **المشاركة بالمثل والإشارة للمصدر:** أي تعديل أو اشتقاق منشور يجب أن يحمل نفس الترخيص تماماً مع الإشارة إلى `ahmad-ovh` وإلى المعدِّل.
- **الاستخدام التجاري:** يتطلب إذناً كتابياً مسبقاً وإشارة إلى `ahmad-ovh`.

المكتبات مفتوحة المصدر المضمنة تبقى تحت تراخيصها الأصلية، انظر [THIRD-PARTY.md](THIRD-PARTY.md).

</div>
