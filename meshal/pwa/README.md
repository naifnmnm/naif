# متجر مشعل لحسابات الألعاب الجاهزة (Nexus Accounts)

هذا المشروع مهيأ للعمل والنشر مباشرة على **GitHub** و **GitHub Pages** تلقائياً.

## التعديلات التي تمت لتوافق GitHub Pages:
- إضافة ملف النشر التلقائي `.github/workflows/deploy.yml` لرفع الموقع تلقائياً بمجرد رفع الملفات إلى GitHub.
- ضبط مسارات البناء والصور في `vite.config.ts` و `src/App.tsx` لتعمل على أي اسم مستودع (Repository) دون مشاكل.
- تحديث `public/404.html` و إضافة `.nojekyll` لدعم التنقل في تطبيقات الصفحة الواحدة (SPA) على GitHub Pages.
- تحديث روابط إعادة التوجيه (Redirect URLs) الخاصة بتسجيل الدخول لتتوافق تلقائياً مع رابط المستودع على GitHub.

## خطوات الرفع والتشغيل على GitHub:
1. أنشئ مستودعاً جديداً (Repository) على حسابك في GitHub (مثلاً باسم `meshal`).
2. ارفع جميع الملفات الموجودة في هذا المجلد (بما فيها مجلد `.github`) إلى المستودع.
3. من داخل المستودع على GitHub، اذهب إلى:
   **Settings** > **Pages** > تحت قسم **Build and deployment** اختر **Source: GitHub Actions**.
4. انتظر دقيقة واحدة حتى يكتمل البناء في تبويب **Actions**، وسيعمل موقعك مباشرة على رابط `https://<username>.github.io/<repo-name>/`.
5. **(مهم لتسجيل الدخول):** أضف رابط موقعك النهائي على GitHub Pages داخل إعدادات **Authentication > URL Configuration > Redirect URLs** في لوحة تحكم Supabase.
