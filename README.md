# Pawmia — landing

Статичний лендінг застосунку Pawmia на [Astro](https://astro.build) + Tailwind CSS v4. Дві мови: українська (`/`) і англійська (`/en/`).

## Запуск

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # готовий сайт у dist/
npm run preview   # перегляд зібраної версії
```

## Структура

| Шлях | Що там |
| --- | --- |
| `src/config.ts` | Домен, посилання на App Store, App Store ID, email, Instagram |
| `src/i18n.ts` | Усі тексти сторінки українською та англійською |
| `src/components/Landing.astro` | Головна сторінка (перший екран + секції) |
| `src/layouts/Base.astro` | `<head>`: SEO, canonical, hreflang, Open Graph, JSON-LD, Smart App Banner |
| `src/pages/privacy.astro`, `support.astro` (+ `en/`) | Політика конфіденційності та підтримка — потрібні для App Store Connect |
| `public/og-uk.png`, `og-en.png` | Прев'ю для Telegram, Instagram, Facebook |
| `supabase/android_waitlist.sql` | Таблиця для листа очікування Android |

## Перед релізом

- [ ] `src/config.ts`: домен, `APP_STORE_URL`, `APP_STORE_ID`, email, Instagram
- [ ] Замінити кнопку на офіційний значок «Download on the App Store» (Apple Marketing Tools, є українська версія) — `src/components/StoreButton.astro`
- [ ] Заповнити `TODO` у FAQ (`src/i18n.ts`), політиці конфіденційності та підтримці
- [ ] Додати фото Мії в секцію «Чому Pawmia» (`src/assets/mia.jpg` + `<Image>` з `astro:assets`)
- [ ] Виконати `supabase/android_waitlist.sql` у Supabase і задати `PUBLIC_SUPABASE_URL` та `PUBLIC_SUPABASE_ANON_KEY` у змінних середовища хостингу
- [ ] Підключити домен, додати сайт у Google Search Console і надіслати `sitemap-index.xml`

## Деплой

Vercel або Cloudflare Pages: імпортувати репозиторій, framework preset — Astro, build command `npm run build`, output `dist`.
