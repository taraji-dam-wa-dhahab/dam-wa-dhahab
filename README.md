# دم وذهب ❤️💛

تطبيق أخبار **الترجي الرياضي التونسي** — كرة القدم وكرة اليد والكرة الطائرة.
نسخة مجانية بالكامل: موقع PWA يُثبّت على الهاتف + ملف APK لأندرويد، دون أي متجر مدفوع.

- **الرابط العام (بعد التفعيل):** https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/
- **تحميل APK:** من قسم **Releases** في هذا المستودع.

## خطوات صاحب الحساب (taraji-dam-wa-dhahab)

### 1) إنشاء المستودع ورفع الملفات
1. ادخل إلى GitHub بحسابك **taraji-dam-wa-dhahab** واضغط **New repository**.
2. اسم المستودع: `dam-wa-dhahab` — واجعله **Public** (عامًا)، دون إضافة README أو .gitignore.
3. اضغط **Create repository**، ثم **uploading an existing file**.
4. اسحب كل ملفات هذه الحزمة (بما فيها مجلد `.github` ومجلد `icons`) إلى صفحة الرفع، ثم **Commit changes**.
   - إذا لم يظهر مجلد `.github` عند السحب، أنشئ الملف يدويًا: **Add file ← Create new file** واكتب الاسم `.github/workflows/build-apk.yml` والصق محتواه.

### 2) تفعيل GitHub Pages (الرابط العام)
1. في المستودع: **Settings ← Pages**.
2. عند **Build and deployment ← Source** اختر **Deploy from a branch**.
3. الفرع: **main** والمجلد: **/ (root)** ثم **Save**.
4. بعد دقائق يصبح التطبيق على: https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/
5. على الهاتف: افتح الرابط في المتصفح ثم «إضافة إلى الشاشة الرئيسية» لتثبيته كتطبيق.

### 3) بناء APK وتنزيله
1. عند كل رفع إلى فرع `main` يعمل بناء APK تلقائيًا (تبويب **Actions**).
2. لتنزيله: **Actions ← آخر تشغيل ناجح ← Artifacts ← dam-wa-dhahab-apk**.
3. لنشر نسخة رسمية في **Releases**: أنشئ وسمًا مثل `v1.0.0` من **Releases ← Draft a new release ← Choose a tag** واكتب `v1.0.0` ثم **Publish release** — سيُبنى APK ويُرفق تلقائيًا.
4. ثبّت ملف `dam-wa-dhahab.apk` على أندرويد؛ قد يطلب الهاتف السماح بالتثبيت من مصادر غير معروفة لأنه خارج المتجر.

## محتوى الحزمة

| الملف | دوره |
|---|---|
| `index.html` | واجهة التطبيق كاملة |
| `manifest.webmanifest` | تعريف التطبيق للتثبيت على الهاتف (PWA) |
| `sw.js` | التخزين للعمل دون إنترنت |
| `icons/` | أيقونتا 192 و512 (درع أصلي خاص بالتطبيق) |
| `package.json` + `capacitor.config.json` | تغليف التطبيق APK عبر Capacitor |
| `.github/workflows/build-apk.yml` | بناء APK تلقائيًا على GitHub |

## ملاحظات
- كل الأرقام (إحصائيات وتصويت ومنافسة مدن) تبدأ من الصفر.
- لا تُذكر أسماء مصادر الأخبار في الواجهة؛ يظهر وسم التحقق ووقت التحديث فقط.
- الدرع أصلي خاص بالتطبيق، وليس شعار النادي الرسمي.
