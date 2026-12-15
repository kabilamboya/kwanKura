# KwanKura

**Responsive Kenya 2027 election-information and virtual prediction-market prototype.**

KwanKura is an independent demo and is not affiliated with the Independent Electoral and Boundaries Commission (IEBC), a political party, or any candidate. Candidate names and market odds are fictional, simulated examples only. This application does not show polling, forecasts, or official 2027 results and does not support real-money wagering, deposits, withdrawals, prizes, or payment integrations.

## Prototype features

- Dark, responsive betting dashboard with a betting-first desktop sidebar and mobile navigation.
- Fictional candidate markets spanning presidential, Governor, Senator, Woman Representative, MP, and MCA categories.
- Selectable outcomes with explicitly simulated decimal odds and one pick per category on a ticket.
- Virtual single bets (each selected pick gets its own stake) or one accumulator multi ticket (one stake across all picks).
- Virtual betting slip with KES stake validation, combined odds, total-stake checks, and potential-return calculations.
- Simulated KES 2,500 starting balance; virtual stakes are deducted when a prediction is placed.
- Prediction history and wallet balance saved locally in the current browser.
- Election explorer, coverage placeholder, results status page, and demo profile.
- React, TypeScript, Vite, Tailwind CSS v4, React Router, Vitest and Playwright tooling.

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL after starting. To create a production build:

```sh
npm run build
```

Run unit tests with `npm test` and browser tests with `npm run test:e2e` (Playwright browsers may need to be installed in the environment first).

## Simulation rules

- All market examples, fictional candidate labels, and odds are demonstration data, not polling or predictions.
- A ticket can contain at most one selection in each bet category; selecting another candidate in that category replaces the existing pick.
- Singles mode stakes the entered amount on each selected pick; Multi mode stakes the amount once on the combined accumulator.
- A multi's combined decimal odds multiply the selected odds; every leg must be correct for that simulated ticket to succeed.
- The wallet balance and stakes are virtual KES with no monetary value.
- Stake limits are KES 10–1,000, no more than two decimal places, and a stake cannot exceed the available virtual balance.
- Potential return is calculated as `stake × decimal odds`; it is not a guaranteed payout.
- Wallet and prediction history are stored in browser local storage. Clearing site data resets the prototype state.
- Results and coverage are not connected to live feeds; no official results or invented news are presented.

## Electoral geography data

The explorer uses county, constituency, and ward names from a historical **2022 baseline**, not a 2027 register. The upstream public-data project cites IEBC Gazette Notice No. 7290; the project repackages those reference records into local JSON and validates the expected totals (47 counties, 290 constituencies, 1,450 wards). Primary reference: [IEBC Gazette Notice 7290](https://www.iebc.or.ke/uploads/resources/L7k6ob1bau.pdf). Repackaging and terms: [nyimbi/kenya_election_data_2022](https://github.com/nyimbi/kenya_election_data_2022).

Run `npm run data:geography` to refresh the checked-in JSON baseline from that documented source. Review source terms and changes before committing refreshed data. The source inspected for this prototype does **not** contain a polling-station directory, and the project has no verified station records; station selection is therefore disabled instead of inventing or scraping personal voter particulars. Replace this dataset with an IEBC-published station list when an authoritative, current release is available. The 2022 hierarchy must be revalidated against IEBC publications before any 2027 use.

The active application styles live in `src/styles.css`; shared responsive patterns and control states are centralized there. The dashboard components remain reusable React components.
