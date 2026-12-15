# KwanKura starter

React + TypeScript + Vite + Tailwind CSS v4 starter for Kenya 2027 election coverage, sourced results, and fictional virtual prediction markets.

**Prototype only.** No real-money betting, official results, or election forecasts. Not affiliated with IEBC.

## Start

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

## Check

```bash
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

The prototype uses in-memory data, so virtual wallet and history reset on refresh. Coverage and results pages are placeholders, not connected to live feeds.

## Publish

Copy these files into the root of the `kwanKura` repository, preserving its `.git` folder. Review changes, then commit and push.
