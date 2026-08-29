# LOFFTER.BY

Премиальный сайт мастерской: мебель Loft, ворота и заборы, сварка металлоконструкций.

## Локально

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Деплой на Vercel

1. Залейте репозиторий на GitHub.
2. Import Project в [Vercel](https://vercel.com/new) — framework Next.js подхватится сам.
3. Env (по желанию): `NEXT_PUBLIC_SITE_URL=https://loffter.by`
4. После деплоя привяжите домен `loffter.by` в Project → Settings → Domains.

```bash
npx vercel
npx vercel --prod
```

Заявки с форм уходят в `POST /api/lead` и пишутся в логи Vercel. Позже можно подключить почту или Telegram.
