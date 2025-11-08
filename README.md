```markdown
# Hayat Tayebeh (صفرروان۲) — School SaaS (MVP scaffold)

این مخزن scaffold اولیه برای ساخت یک محصول SaaS برای مدارس (سه‌زبان: فارسی/انگلیسی/عربی) است.
هدف: فراهم کردن ساختار اولیه فرانت‌اند (Next.js) و بک‌اند (NestJS)، تنظیمات Docker، CI ساده و backlog اولیه برای راه‌اندازی MVP.

حالت فعلی: scaffold اولیه — باید در مخزن گیت قرار گرفته و push شود.

ساختار پیشنهادی:
- frontend/    -> Next.js (React) + i18n
- backend/     -> NestJS (TypeScript) + TypeORM (Postgres)
- docker/      -> Dockerfiles و docker-compose.yml
- .github/     -> GitHub Actions CI
- issues/      -> backlog و tasks

شروع سریع (لوکال، پس از اینکه repo ساخته و فایل‌ها push شد):
1. کپی مخزن روی ماشین:
   git clone <repo-url>
   cd <repo>

2. راه‌اندازی با docker-compose (پیشنهادی برای توسعه محلی):
   docker-compose up --build

3. فرانت‌اند روی http://localhost:3000
   بک‌اند روی http://localhost:4000

توضیحات بیشتر داخل هر پوشه موجود است.
```