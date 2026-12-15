# KwanKura

**Kenya 2027 Election Coverage, Results & Virtual Prediction Markets**

> **Project status: Planning / prototype.** The features described below are the intended product scope, not a claim that they are implemented. KwanKura is an independent experimental project and is **not affiliated with the Independent Electoral and Boundaries Commission (IEBC)** or any political party. Prediction markets, odds, balances and stakes are **simulated**. No real-money wagering, deposits, withdrawals or prizes are supported.

## Overview

KwanKura is a proposed responsive web platform combining three experiences:

1. **Election coverage:** a central place to follow election-related updates and curated coverage.
2. **Results dashboard:** a clear, source-attributed view of published election results, with explicit status labels and timestamps.
3. **Virtual prediction markets:** an educational simulation where users explore election outcomes using fictional markets, virtual Kenyan shillings (KES), and transparent payout calculations.

The initial focus is Kenya's 2027 General Election. The platform will distinguish **verified election information** from **fictional or simulated market data** at every point in the interface.

## Product goals

- Create a polished, mobile-friendly election information and prediction experience.
- Make results easy to browse by election type and geographic area.
- Show the origin, update time and verification status of election data.
- Demonstrate virtual market selection, stake validation and payout calculations without financial risk.
- Build maintainable React/TypeScript components and a testable architecture.
- Support accessibility, privacy, responsible data handling and clear content labeling.

## Planned features

### 1. Election dashboard

- Overview cards for presidential, gubernatorial, senatorial and parliamentary contests.
- Search and filters for counties and constituencies where applicable.
- Election timeline and important notices.
- Separate panels for news, results and simulated markets.
- Mobile-friendly navigation and responsive layouts.

### 2. Election coverage

- Curated updates with headline, publisher, publication time and source link.
- Optional embedded streams **only where embedding rights and provider terms allow**.
- Clear separation of reporting, official announcements and commentary.
- Moderation and correction workflow for inaccurate or outdated content.

### 3. Results dashboard

- Contest and location filters.
- Results status: `Not reported`, `Provisional`, `Verified from source`, or `Officially declared` (only when supported by the relevant authority).
- Source URL, retrieval time and last-updated timestamp for each displayed dataset.
- No inferred winners, fabricated vote totals or premature declarations.
- Distinct styling so official results cannot be confused with virtual market predictions.

### 4. Virtual prediction markets

- Fictional candidate/outcome examples for development and demos.
- Market cards with clearly labeled **simulated odds**.
- Outcome selection and a virtual bet slip.
- Virtual KES wallet, stake validation and potential-return preview.
- Simulated transaction history and settlement scenarios.
- Market lifecycle states: `Draft`, `Open`, `Suspended`, `Closed`, `Settled`.
- Markets close before settlement; settlement is based on a documented outcome rule and a verified source, never a speculative projection.

**Example (simulation only):** A virtual stake of KES 100 at decimal odds of 2.50 gives a potential total return of KES 250, including the original KES 100 stake, and a potential net gain of KES 150. This is a mathematical demonstration, **not a prediction or an offer to gamble**.

### 5. Virtual wallet and history

- Clearly labeled starting demo balance in virtual KES.
- Ledger-style record of virtual stakes, credits and settlements.
- Insufficient-balance and invalid-stake handling.
- No M-Pesa integration or other real-money payment rails in the prototype.
- No cash-out, conversion to money, transferable rewards or prizes.

### 6. User experience

- Dashboard, Elections, Coverage, Results, Predictions, History and Profile pages.
- Dark interface inspired by contemporary sports dashboards, with original KwanKura branding.
- Loading, empty, error and offline states.
- Keyboard navigation, visible focus indicators and accessible form labels.

## Suggested technology stack

| Layer | Proposed technology | Purpose |
| --- | --- | --- |
| Frontend | React + TypeScript | Component-based, type-safe UI |
| Tooling | Vite | Local development and builds |
| Styling | Tailwind CSS | Responsive styling |
| Routing | React Router | Page navigation |
| Data fetching | TanStack Query | Async state, caching and refresh |
| Backend (later phase) | Node.js + Express | APIs and market administration |
| Database (later phase) | PostgreSQL | Users, markets, source records and ledger |
| UI testing | Playwright | Browser-level regression tests |
| Unit testing | Vitest | Business rules and calculations |
| Version control | Git + GitHub | Source management and collaboration |

This stack is a **proposal**. The repository currently starts from a README-only baseline; the commands below apply **after the application has been scaffolded**.

## Proposed repository structure

```text
kwanKura/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── elections/
│   │   ├── markets/
│   │   └── wallet/
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Elections.tsx
│   │   ├── Coverage.tsx
│   │   ├── Results.tsx
│   │   ├── Predictions.tsx
│   │   ├── History.tsx
│   │   └── Profile.tsx
│   ├── data/
│   │   └── mockElections.ts
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   └── e2e/
├── README.md
└── package.json
```

## Getting started (once frontend files exist)

### Prerequisites

- A current Node.js LTS release and npm.
- Git.
- Syncfusion Code Studio, VS Code or another compatible editor.

### Clone the repository

```bash
git clone https://github.com/kabilamboya/kwanKura.git
cd kwanKura
```

### Scaffold the frontend (initial setup only)

If the repository still contains only `README.md`, scaffold a Vite React/TypeScript app in a **temporary directory**, then copy the generated application files into the repository while preserving `.git` and this README:

```bash
npm create vite@latest kwankura-frontend -- --template react-ts
```

Move the generated frontend files into the repository using your editor or file manager. Do **not** overwrite the repository's `.git` directory. Install the remaining dependencies and configure Tailwind CSS using its documentation for the installed version.

### Run locally (after setup)

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal (commonly `http://localhost:5173`).

### Build (after setup)

```bash
npm run build
```

### Tests (after test tooling and scripts are configured)

```bash
npx playwright test
```

These commands are **not yet guaranteed to run** on the current README-only repository.

## Data model (planned)

- **Election:** id, year, contest type, jurisdiction, status.
- **Candidate/Option:** id, display name, contest id, fictional/demo flag.
- **Source record:** source URL, publisher, retrieved at, published at, verification status.
- **Result:** election id, option id, count/value, status, source record id, updated at.
- **Market:** id, question, outcomes, simulated odds, open/close times, status, settlement rule.
- **Virtual wallet:** user id, virtual balance, ledger entries.
- **Virtual prediction:** market id, outcome id, stake, odds snapshot, placed at, status, settlement amount.

Official results and simulated markets should use separate models, APIs and UI labels to prevent accidental mixing.

## Key business rules

1. **Virtual currency only:** All balances, stakes and payouts are simulated and have no monetary value.
2. **Stake validation:** A stake must be numeric, positive and within the configured demo minimum/maximum, and cannot exceed the available virtual balance.
3. **Odds snapshot:** Store the odds displayed when a simulated prediction is confirmed.
4. **Return calculation:** `potentialReturn = stake * decimalOdds`; `potentialNetGain = potentialReturn - stake`.
5. **Wallet integrity:** Deduct a stake once; do not allow duplicate submission or negative balances.
6. **Market controls:** Do not accept new predictions on suspended, closed or settled markets.
7. **Settlement:** Apply the published market resolution rule consistently; preserve an auditable history.
8. **Source integrity:** Do not label results as official without a source supporting that designation.
9. **No election forecasts:** Simulated odds must not be presented as real probabilities, polling or predictions of who will win.

## Quality assurance strategy

Playwright and Vitest coverage should include:

- Page navigation and responsive layouts (desktop and mobile).
- Search/filter behavior across election types and locations.
- Distinct labeling for simulated markets versus sourced results.
- Stake boundaries: empty, zero, negative, nonnumeric, too large and insufficient funds.
- Payout calculation, rounding and decimal precision.
- Wallet updates and prevention of duplicate bets.
- Closed/suspended market restrictions.
- Prediction history and settlement state transitions.
- Source attribution, timestamps, missing-source and stale-data states.
- Keyboard access, focus management and accessible names.
- API errors, loading states and recovery behavior.

Prefer isolated test fixtures over shared tenant data. Mock external election feeds for deterministic automated tests; reserve live-source checks for controlled integration testing.

## Delivery roadmap

### Phase 1: UI foundation
- Initialize React, TypeScript, Vite and Tailwind.
- Build layout, navigation, reusable cards and mock datasets.
- Implement dashboard, coverage and results screens.

### Phase 2: Virtual prediction experience
- Build market cards and outcome selection.
- Add virtual wallet, stake validation, payout preview and history.
- Add unit tests for calculation and state transitions.

### Phase 3: Data and administration
- Introduce backend APIs and PostgreSQL.
- Add source ingestion, verification metadata and market management.
- Add authentication, access controls and audit logs as required.

### Phase 4: Hardening and release
- Expand Playwright regression coverage.
- Perform accessibility, security and performance checks.
- Review content licensing, privacy, and Kenyan regulatory requirements before public launch.
- Deploy a clearly labeled demonstration environment.

## Safety, compliance and editorial principles

- **Not an official election platform:** Link users to the relevant official election authority for authoritative declarations.
- **No real-money betting:** Any future proposal involving real stakes, payments or prizes requires specialist Kenyan legal and regulatory review before implementation or launch.
- **No false authority:** Never imply that simulated odds or third-party reporting are official results.
- **Source transparency:** Display source names, links, timestamps, status and corrections.
- **Privacy by design:** Collect minimal user data, secure credentials and provide a clear privacy notice before public registration.
- **Content rights:** Only embed or redistribute streams, logos and articles with appropriate rights or permissions.
- **Nonpartisan presentation:** Apply consistent rules and labels across candidates, parties and jurisdictions.

## Contribution guidelines

Contributions are welcome as the prototype develops.

1. Open an issue describing the feature, bug or test gap.
2. Create a feature branch from `main`.
3. Keep changes focused and add relevant tests.
4. Open a pull request with a summary, screenshots for UI changes and testing notes.
5. Avoid committing secrets, personal data or unlicensed media.

## Project links

- **Repository:** [kabilamboya/kwanKura](https://github.com/kabilamboya/kwanKura)
- **Official election information:** Refer to the Independent Electoral and Boundaries Commission (IEBC) and its published channels for authoritative information.

## License

**Not yet selected.** Until a license is added, the repository should not be assumed to grant permission to reuse or redistribute its code. Choose an appropriate license before inviting broad code reuse.

---

**KwanKura**: Explore election coverage, understand published results and experiment with virtual prediction markets, without real-money wagering.

## Election data

The `src/data/` directory contains the datasets used by the prototype:

- `elections/electivePositions.json`: elected offices and their electoral levels.
- `geography/counties.json`: Kenyan counties and their standard three-digit county codes.
- Constituencies, wards and polling stations: intentionally incomplete pending an authoritative, current dataset.
- Candidate nominations: intentionally incomplete pending official verification.
- Results: intentionally empty; never invent 2027 vote totals.
- Markets: fictional scenarios for virtual-money demonstrations only.

### Geography hierarchy

Country → County → Constituency → Ward → Polling station.

Use the correct electoral scope for each contest:

- President: national, with lower-level reporting breakdowns.
- Governor, Senator and Woman Representative: county.
- Member of National Assembly: constituency.
- Member of County Assembly: ward.

Do not treat every result as a county-level contest.

### Import example

```ts
import positions from './data/elections/electivePositions.json';
import counties from './data/geography/counties.json';
```

### Source references

- IEBC Handbook on Elective Positions: https://www.iebc.or.ke/uploads/resources/wNa7w1TbBm.pdf
- IEBC Elections (General) Amendment Regulations 2017: https://www.iebc.or.ke/uploads/resources/wNa7w1TbBm.pdf
- IEBC election information: https://www.iebc.or.ke/election/?ppns

Before production, confirm geography, candidate lists, polling stations and results with current IEBC publications, and retain source metadata for every imported dataset.
