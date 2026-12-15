# مذكرة

موقع مذاكرة شخصي بيشرح مواد الكلية من ملفاتها نفسها.

- **OS (نظام التشغيل):** شرح كامل لكل محاضرة، الشيتات محلولة، واللابات خطوة خطوة.
- **Computer Networks / DSP / Numerical Computing / SAAD:** خريطة كاملة لكل محاضرة وملف من الدرايف، بعدد السلايدات وعنوان كل سلايد.

## تشغيل

    npm install
    npm run dev      # تطوير
    npm run build    # بناء للإنتاج في dist/

## البنية

- `src/content/` — محتوى مادة OS (محاضرات، شيتات، لابات) كملفات TypeScript.
- `src/data/other-subjects.ts` — فهرس باقي المواد، مولّد من ملفات الدرايف (أسماء الملفات، عدد السلايدات، عناوين السلايدات).
- `src/subjects.ts` — سجل المواد + فهرس البحث.
- `src/components/` — الواجهة: navbar، sidebar، صفحات المحاضرات/الشيتات/اللابات، وبحث.
- `src/styles/` — نظام التصميم: tokens، base، layout، prose، ui (دارك + لايت، RTL).

الاستضافة: GitHub Pages من `main` عبر GitHub Actions.
