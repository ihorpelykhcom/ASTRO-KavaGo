# ASTRO-KavaGo

Вебсайт кавового бренду **Kava & Go** (100% спешелті-арабіка, дріп-пакети та швидке замовлення через PayMock) на Astro 7 (SSR), Tailwind CSS v4 та Cloudflare Workers.

## Вимоги

- Node.js `>= 22.12.0`
- pnpm

## Швидкий старт

```sh
pnpm install
cp .env.example .env
pnpm run dev
```

## Змінні оточення

| Змінна | Обов’язкова | Призначення | Значення за замовчуванням |
| --- | --- | --- | --- |
| `PAYMOCK_API_KEY` | Так (для prod) | Ключ API платіжної пісочниці PayMock | Задається у `.env` або секретах Cloudflare |
| `PAYMOCK_BASE_URL` | Ні | Базовий URL сервісу PayMock | `https://paymock.ihornone.site` |

## Команди

| Команда | Призначення |
| --- | --- |
| `pnpm run dev` | Запуск локального Astro dev-сервера |
| `pnpm run build` | SSR-збірка під Cloudflare Workers у `dist/` |
| `pnpm run preview` | Локальний перегляд зібраного сайту |
| `pnpm run astro -- check` | Перевірка типів та Astro CLI |

## Структура проєкту

```text
public/
  favicon.png, favicon.ico, logo.png
  robots.txt, sitemap.xml, llms.txt, pricing.md
  images/                # Оптимізовані WebP-зображення з прозорістю
  videos/                # Промо-відео бренду (about-us, coffee-bag)
  js/main.js             # Відтворення відео, плавний скрол, мобільне меню
src/
  components/
    checkout/            # CheckoutProductSummary.astro, checkoutClient.ts
    Header.astro, Hero.astro, ProductShowcase.astro, VideoBanner.astro
    AboutUs.astro, MarqueeBanner.astro, Testimonials.astro, FAQ.astro
    Footer.astro, CheckoutModal.astro
  layouts/Layout.astro   # Загальний шаблон, Unbounded + Manrope, OG/Canonical
  lib/                   # products.ts, faqs.ts, paymock.ts, orders.ts
  pages/
    index.astro          # Головна сторінка + JSON-LD @graph
    order/status.astro   # Сторінка статусу оплати (noindex)
    api/                 # checkout.ts, status.ts, webhook.ts
  styles/global.css      # Токени теми та типографіка Tailwind CSS v4
```

## Перед продакшеном

- Форма розсилки у футері працює в **демо-режимі** (імітує відправку локально).
- Оновіть домен `kavago.ua` у `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `src/layouts/Layout.astro` та `src/pages/index.astro`.
- Перенесіть ключ `PAYMOCK_API_KEY` у секрети Cloudflare Workers і приберіть fallback-ключ із `src/lib/paymock.ts`.
