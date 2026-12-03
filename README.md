
<div align="center">
  <h1>Signalist — Real-Time Stock Market & AI Insights Platform</h1>
  <p>
    A full-stack dark-mode financial analytics platform for live market tracking, interactive candlestick charts, sector heatmaps, personalized watchlists, and AI-powered market briefings.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15.5-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/TailwindCSS-4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-00684A?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Better_Auth-1.3-111827?style=for-the-badge" alt="Better Auth" />
    <img src="https://img.shields.io/badge/Inngest-Workflows-6366F1?style=for-the-badge" alt="Inngest" />
  </p>

  <br />
  <img src="public/assets/images/dashboard-preview.png" alt="Signalist Dashboard Preview" width="100%" />
</div>

---

## Overview

**Signalist** brings real-time market intelligence into a responsive dark-mode workspace built on Next.js App Router, Turbopack, MongoDB, and TradingView widgets. Users can authenticate securely, explore live market heatmaps and sector trends, search stocks (`Ctrl+K` / `Cmd+K`), inspect individual ticker fundamentals and technical indicators, and receive AI-curated daily news digests powered by Inngest and Google Gemini.

---

## Key Features

- **Live Market Dashboard**: Interactive TradingView Market Overview, S&P 500 Sector Heatmap, Real-Time Stock Quotes, and Top Market Stories.

- **Deep Ticker Analytics (`/stocks/[symbol]`)**: Symbol summary header, interactive candlestick & baseline charts, technical analysis gauge, company profile, financial statements, and watchlist toggle.

- **Fast Command Search (`Ctrl+K` / `Cmd+K`)**: Instant ticker lookup powered by Finnhub API with built-in popular stock fallback when running offline or without an API key.

- **Authentication & Investor Onboarding**: Email/password sign-up and sign-in via Better Auth backed by MongoDB, capturing investment goals, risk tolerance, country, and preferred industry.

- **Event-Driven AI Workflows (Inngest + Gemini)**:
  - Automated personalized welcome emails upon account creation (`app/user.created`).
  - Scheduled daily market news summaries (`0 12 * * *` / `app/send.daily.news`) tailored to user watchlists and delivered via Nodemailer.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router, Turbopack, Server Actions), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, Radix UI / Shadcn components, Lucide Icons, Sonner |
| **Market Data & Charts** | TradingView Embed Widgets, Finnhub REST API |
| **Auth & Database** | Better Auth (`mongodbAdapter`), MongoDB, Mongoose |
| **Automation & AI** | Inngest, Google Gemini (`gemini-2.5-flash-lite`), Nodemailer |

---

## Project Structure

```text
├── app/
│   ├── (auth)/             # Sign-in & sign-up routes and layout
│   ├── (root)/             # Protected dashboard & /stocks/[symbol] pages
│   └── api/inngest/        # Inngest background workflow endpoint
├── components/             # Header, NavItems, SearchCommand, TradingViewWidget, WatchlistButton, UI primitives
├── database/
│   ├── mongoose.ts         # Cached MongoDB connection helper
│   └── models/             # Mongoose schemas (watchlist.model.ts)
├── hooks/                  # Custom hooks (useTradingViewWidget, useDebounce)
├── lib/
│   ├── actions/            # Server Actions (auth, finnhub, user, watchlist)
│   ├── better-auth/        # Better Auth instance configuration
│   ├── inngest/            # Inngest client, functions, and AI prompt templates
│   ├── nodemailer/         # Email transporter and HTML email templates
│   └── constants.ts        # TradingView widget configs & stock lists
├── scripts/
│   ├── local-mongo.mjs     # Local in-memory MongoDB runner for quick dev setup
│   └── test-db.mjs         # Database connectivity verification script
└── types/                  # Global TypeScript declarations
```

---

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/Vignesh1116/Trading-Application.git
cd Trading-Application
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root by copying from the provided `.env.example`:

```bash
cp .env.example .env
```

Or configure manually:

```env
NODE_ENV=development
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Database (MongoDB Atlas or local MongoDB)
MONGODB_URI=mongodb://127.0.0.1:27017/signalist

# Authentication
BETTER_AUTH_SECRET=replace_with_a_strong_random_secret
BETTER_AUTH_URL=http://localhost:3000

# Market Data (Finnhub - optional for fallback search, required for live search/news)
FINNHUB_API_KEY=your_finnhub_api_key
NEXT_PUBLIC_FINNHUB_API_KEY=your_finnhub_api_key
FINNHUB_BASE_URL=https://finnhub.io/api/v1

# AI & Email Workflows (Optional)
GEMINI_API_KEY=your_gemini_api_key
NODEMAILER_EMAIL=your_email_address
NODEMAILER_PASSWORD=your_email_app_password
```

### 3. Run Locally

If you do not have a MongoDB Atlas cluster or local `mongod` installed, start the built-in local MongoDB memory server first:

```bash
node scripts/local-mongo.mjs
```

Verify the database connection:

```bash
npm run test:db
```

Start the Next.js development server:

```bash
npm run dev
```

*(Optional)* Start the Inngest dev server for background email workflows:

```bash
npx inngest-cli@latest dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser, create an account on `/sign-up`, and explore the live dashboard.

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |
| `npm run test:db` | Test MongoDB connection from `.env` |

---

## Prerequisites & Local Development Tips

- **Node.js**: `v18.18+` or `v20+` recommended.
- **MongoDB**: You can either connect to a cloud MongoDB Atlas instance or run the built-in memory server using `node scripts/local-mongo.mjs`.
- **TradingView Widgets**: Embedded client-side widgets require an active internet connection to load charts and real-time feeds.

---

<div align="center">
  Developed & maintained by <strong>Vignesh</strong> & <strong>Santhosh Kumar S</strong>
</div>
