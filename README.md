# Portfolio — Te Trung Hieu

Personal portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, deployed on **Vercel**.

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14.2.8 (App Router) |
| Language | TypeScript / JavaScript |
| Styling | Tailwind CSS + SCSS |
| UI Icons | lucide-react |
| Font | Inter (next/font) |
| Notifications | react-toastify |
| Contact | Nodemailer (Gmail SMTP) + Telegram Bot API |
| Analytics | @vercel/analytics + @vercel/speed-insights |
| Package Manager | pnpm |

## Features

- **About** — intro, social links, resume download
- **Timeline** — education & work history with glow card effect
- **Skills** — marquee carousel with skill icons
- **Publications** — research paper cards (auto-sorted by date)
- **Contact** — form → Telegram + Email with rate limiting & XSS protection
- **Accessibility** — skip-to-content link, `aria-*` attributes, semantic HTML
- **Security** — CSP Report-Only, HTML escaping, server-side validation, rate limiter

## Getting Started

```bash
# Install
pnpm install

# Dev server (port 3001)
pnpm dev

# Build
pnpm build

# Lint
pnpm lint
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `EMAIL_ADDRESS` | Yes | Gmail address for contact form |
| `GMAIL_PASSKEY` | Yes | Gmail app password |
| `TELEGRAM_BOT_TOKEN` | Yes | Telegram bot token |
| `TELEGRAM_CHAT_ID` | Yes | Telegram chat ID for notifications |

## Project Structure

```
├── app/
│   ├── api/contact/route.js     # Contact form API (rate-limited)
│   ├── components/               # UI components
│   │   ├── helper/               # GlowCard, ScrollToTop, SectionHeader
│   │   └── homepage/contact/     # Contact form + info section
│   ├── css/globals.scss          # Global styles + glow card CSS
│   ├── publications/page.tsx     # Full publications list
│   ├── error.tsx                 # Error boundary
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx             # 404 page
│   └── page.tsx                  # Homepage
├── public/                       # Static assets
├── utils/                        # Utilities & data
│   └── data/                     # Publications, skills, timeline
├── next.config.mjs               # Security headers, image config
├── tailwind.config.ts            # Tailwind config
└── tsconfig.json                 # TypeScript config
```

## Scripts

- `pnpm dev` — Start dev server at `localhost:3001`
- `pnpm build` — Production build
- `pnpm start` — Start production server
- `pnpm lint` — ESLint with TypeScript rules

## Deployment

Deployed on Vercel. Push to `main` → auto-deploys via Vercel Git integration.

## License

MIT © Te Trung Hieu
