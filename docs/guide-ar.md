<div dir="rtl">

# اصنع موقعك الشخصي (دليل الاستخدام خطوة بخطوة)

[English](guide-en.md)

هذا الدليل مصمّم لمن ليس لديهم أي خلفية برمجية. بنهاية الخطوات سيكون لديك مجلد موقع جاهز على جهازك ورابط مجاني على الإنترنت يمكنك مشاركته مع الجميع.

## ماذا تنزّل أولاً؟

نزّل هذين الملفين من [صفحة أحدث إصدار](https://github.com/ahmad-ovh/atelier/releases/latest) واحفظهما في مجلد `Downloads`:

1. [website-planner.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner.zip) — يضيف مساعد التخطيط إلى Claude *(البديل عند تعذر رفع المهارات: [website-planner-prompt.txt](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner-prompt.txt))*.
2. [my-website.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip) — مجلد مشروعك الجاهز وبداخله المصمِّم.

*(الإنترنت بطيء أو مقيد؟ راجع [دليل الإعداد على شبكة بطيئة أو دون إنترنت](offline-setup.md) قبل البدء.)*

## قبل أن تبدأ

1. أنشئ حساباً شخصياً مجانياً (أو سجّل الدخول) في **[Claude](https://claude.ai)** و **[Google Antigravity](https://antigravity.google)**.
2. ثبّت تطبيق **Google Antigravity** وسجّل الدخول.
3. ثبّت **Node.js** (الأداة المجانية التي يعتمد عليها Antigravity لبناء الصفحات):
   - ادخل إلى [nodejs.org](https://nodejs.org) ونزّل نسخة **LTS**.
   - شغّل ملف التثبيت واترك جميع الخيارات الافتراضية كما هي.
4. تأكد أن Node.js يعمل بشكل صحيح:
   - **على Windows:** اضغط زر Start، اكتب `powershell` وافتح **Windows PowerShell** (أو Command Prompt).
   - **على Mac:** افتح **Terminal**.
   - اكتب الأمر التالي واضغط **Enter**:

<div dir="ltr">

```text
node -v
```

</div>

   يجب أن يظهر رقم مثل `v22.12.0` أو أعلى (مثلاً `v24.11.0`). إذا ظهرت رسالة "not recognized" أو "command not found" فأعد تشغيل الجهاز ثم جرّب مرة أخرى.
5. جهّز ملفاتك:
   - سيرتك الذاتية (PDF أو نص) أو نبذة مختصرة عن عملك.
   - من صورة إلى 6 صور (صورة شخصية و/أو صور لأعمالك) بصيغة `.jpg` أو `.png`. *(ملاحظة: صور iPhone بصيغة `.HEIC` تتحول تلقائياً على Mac، أما على Windows فالأفضل تصديرها كـ JPG أولاً.)*

## الجزء الأول: تخطيط المحتوى مع Claude (نحو 10–15 دقيقة)

1. ادخل إلى [claude.ai](https://claude.ai) وسجّل الدخول.
2. من **Settings > Capabilities** فعّل خيار **Code execution and file creation**.
3. من **Customize > Skills > + > Create skill > Upload a skill** اختر الملف `website-planner.zip` (**دون فك ضغطه**)، وتأكد أنه مفعّل.
4. ابدأ محادثة جديدة واكتب: **«خطّط لموقعي الشخصي.»** (يمكنك الكتابة بالعربية أو الإنجليزية.)
5. أجب عن جولتين سريعتين من الأسئلة البسيطة — رفع سيرتك الذاتية أو لصقها يجعل الخطوة أسرع بكثير.
6. عند انتهاء Claude، نزّل الملف **`site-brief.md`** الذي يسلّمك إياه.

- **لم يظهر زر رفع المهارة؟** افتح `website-planner-prompt.txt` وانسخ كل محتواه، والصقه كأول رسالة في محادثة جديدة على Claude، ثم أكمل من الخطوة 5.
- **لم يظهر زر تنزيل للملف؟** انسخ النص الذي يطبعه Claude داخل المربع إلى **Notepad** (Windows) أو **TextEdit > Format > Make Plain Text** (Mac)، واحفظه باسم `site-brief.md`.

## الجزء الثاني: بناء الموقع في Antigravity (نحو 15–20 دقيقة)

1. فك ضغط **`my-website.zip`**:
   - **على Windows:** انقر بزر الفأرة الأيمن على الملف واختر **Extract All...** ثم ضعه في مسار قصير مثل **`C:\sites\my-website`**.
   - **على Mac:** انقر نقراً مزدوجاً على الملف وانقل المجلد إلى مكان واضح مثل Desktop أو Documents.
2. ضع ملف **`site-brief.md`** داخل هذا المجلد بجانب `START-HERE.txt`. *(لا مشكلة إن حفظه المتصفح باسم `site-brief.md.txt` أو `site-brief (1).md`.)*
3. ضع صورك (ويمكنك أيضاً وضع السيرة الذاتية PDF إذا أردت زر تحميل لها) داخل مجلد **`assets`**.
4. افتح **Google Antigravity**، واختر **File > Open Folder** ثم حدّد المجلد الذي يحتوي على `START-HERE.txt`.
5. في محادثة الوكيل على الجانب، اكتب **`/website-designer`** واضغط **Enter**.
6. عندما يطلب Antigravity السماح بتشغيل أمر الإعداد، اضغط **Allow** أو **Accept**. في المرة الأولى ينزّل حزمة التصميم (نحو 100 ميغابايت على القرص) ويجهّز صورك تلقائياً.
7. عند الانتهاء يبني المصمِّم موقعك وينشئ ملف **`publish-site.zip`** مباشرة داخل مجلد مشروعك.
   - يمكنك طلب أي تعديل بكلمات بسيطة في المحادثة نفسها (*«اجعل الألوان أهدأ»*، *«اختصر النبذة»*، *«بدّل الصورة الثانية»*).
   - قبل النشر، راجع قائمة **العناصر العامة (Public items)** التي يعرضها عليك Antigravity واطلب حذف أي رقم هاتف أو ملف لا تريد ظهوره للعامة.

## الجزء الثالث: انشر موقعك مجاناً على الإنترنت (نحو دقيقتين)

### الأسهل: Netlify Drop (دون أي خطوات تقنية)

1. افتح **[Netlify Drop](https://app.netlify.com/drop)** (أو `https://netlify.app/go`).
2. أنشئ حساباً مجانياً أو سجّل الدخول *(مهم: تسجيل الدخول يحفظ موقعك منشوراً بشكل دائم بدلاً من انتهائه بعد ساعة)*.
3. افتح مجلد مشروعك واسحب ملف **`publish-site.zip`** وأفلته مباشرة في مربع الرفع على صفحة Netlify.
4. سيظهر رابط موقعك المباشر خلال ثوانٍ! ويمكنك تغيير اسم الرابط المجاني من **Site configuration > Change site name**.

### بديل: GitHub Pages

1. أنشئ حساباً مجانياً على [github.com](https://github.com) وأنشئ مستودعاً عاماً باسم `yourname.github.io`.
2. اختر **uploading an existing file**، وفك ضغط **`publish-site.zip`** أولاً، ثم اسحب كل ما بداخل المجلد المفكوك (`index.html` و `static/` و `assets/`) إلى GitHub واضغط **Commit changes**.
3. يصبح موقعك متاحاً على `https://yourname.github.io` خلال دقائق.

## اختياري: تثبيت مهارة المصمِّم وحدها (`website-designer.zip`)

إذا كنت قد نزّلت `website-designer.zip` بدلاً من `my-website.zip`:

1. فك ضغط `website-designer.zip` ليظهر مجلد `website-designer` (تأكد أن `SKILL.md` بداخله مباشرة وليس داخل مجلد إضافي).
2. ضع المجلد في **واحد** من المسارات التالية (وأنشئ المجلدات الناقصة عند الحاجة):
   - **لمشروع واحد:** `<مجلد مشروعك>/.agents/skills/website-designer/`
   - **لكل المشاريع (Windows):** `%USERPROFILE%\.gemini\config\skills\website-designer\`
   - **لكل المشاريع (Mac):** `~/.gemini/config/skills/website-designer/`
3. افتح مجلد مشروعك (الذي يحتوي على `site-brief.md` ومجلد `assets`) في Antigravity واكتب `/website-designer`.

## إذا واجهتك مشكلة

| ما تراه | ما تفعله |
|---|---|
| الأمر `/website-designer` لا يفعل شيئاً | تأكد أنك فتحت المجلد نفسه الذي يحتوي على `START-HERE.txt` وليس المجلد الأعلى منه. |
| رسالة `"node" is not recognized` أو أن Node قديم | ثبّت Node.js بنسخة **LTS** من [nodejs.org](https://nodejs.org)، ثم أعد تشغيل جهازك وافتح Antigravity مجدداً. |
| فشل تنزيل الحزمة أو كان التنزيل محجوباً | راجع [دليل الإعداد دون إنترنت](offline-setup.md) — وضع ملف `atelier-kit.zip` بجانب `START-HERE.txt` يحل المشكلة فوراً. |
| فشل التثبيت مرتين | يبني المصمِّم تلقائياً نسخة أبسط في المجلد `site-fallback/` حتى لا تتوقف. |
| الخطوط تبدو عادية (مثل Arial أو Times) | أنت تعاين الموقع دون اتصال بالإنترنت؛ تظهر الخطوط تلقائياً بمجرد الاتصال. |
| القائمة أو تكبير الصور لا يعمل عند فتح `index.html` مباشرة | هذا طبيعي عند فتح الملف من قرص الجهاز؛ يعمل كل شيء في المعاينة أو بعد رفع `publish-site.zip` على Netlify. |

</div>
