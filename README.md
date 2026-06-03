# Bangarpet Chats — Marketing Website

A modern, single-page marketing site for **Bangarpet Chats**, the Karnataka-born chaat brand famous for white (clear) pani puri and masala puri stalls across Bengaluru.

Built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, and **Lucide** icons — ready to deploy on [Vercel](https://vercel.com) (free tier).

## Features

- Heritage story (Bangarapet → Bengaluru)
- Signature menu & categories
- Outlet locator with Google Maps links
- Swiggy & Zomato order CTAs
- Franchise / partnership pitch section
- Contact form (demo — wire to Formspree or API)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected).
4. Deploy — no environment variables required for the static demo.

Or use the CLI:

```bash
npx vercel
```

## Customization before client handoff

Edit `src/lib/data.ts` for:

- Official phone, email, WhatsApp
- Outlet list & hours
- Menu prices
- Swiggy / Zomato URLs per franchise group

Replace the contact form in `src/components/Contact.tsx` with [Formspree](https://formspree.io), Resend, or a Vercel serverless function.

Add real food photography under `public/` and use `next/image` in `Hero.tsx`.

## Research sources

Public listings and articles used to compile copy: Zomato, Swiggy, Google Maps, JustDial, [WhatsHot Bangalore](https://www.whatshot.in/bangalore/try-out-this-unique-white-paani-puri-just-80-km-away-from-bangalore-c-33003), [News18](https://www.news18.com/lifestyle/bangarapets-famous-ramesh-chat-serves-white-paani-puri-know-its-history-7580365.html).

## License

Demo site for commercial pitch — confirm branding rights with the client before production launch.
