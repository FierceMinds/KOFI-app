# KOFI — Personal Finance App PRD v1.0

Nov 29, 2026  · @Marek Szpitun

## Status and how to read this PRD

PRD v1.0 is the build spec for the KOFI MVP. It merges the 19 Nov PRD draft, the Rental Management Addendum (29 Nov) and the Dashboards and Budgeting Addendum, with every Phase 1 decision applied. Where those sources disagree, this document wins.

- **IDs:** every requirement has an ID. Claude Code turns each ID into a task and its acceptance criterion into a test.
- **Priority:** Must, Should, Could, or Won't (MVP).
- **Tier (Musts only):** Alpha = needed for the owner-only alpha (target 31 Dec 2026). Beta = needed before the family and friends beta. Should and Could items have no tier and follow the Musts.
- **Status:** draft for owner sign-off. Sign-off gate: every Must has an ID, a tier and a testable acceptance criterion.
- **Open items** are listed in section 16. None of them blocks Phase 2 (repo scaffold).

## 1. Overview and problem statement

KOFI is a web and iPhone app that puts personal budgeting, rental management and investment tracking in one place. It is built first for the owner, then for a small circle of family and friends.

### 1.1 Context

I manage three separate financial domains: household budget and monthly payments, three rental properties, and an investment portfolio. Each lives in a different place: bank apps, email inboxes, spreadsheets, the broker platform, and paper or PDF contracts. No single view shows where my money stands, what is due, and what needs a decision.

### 1.2 Problems

**P1 — Budget and payments are reactive, not managed.** Spending, invoices and payments are spread across accounts and inboxes. I can't see in one place what I've spent against plan, which invoices are open, or what is due this month.

- Payments are tracked by memory or ad hoc reminders, so late or missed payments are possible.
- Spending is reviewed after the fact, if at all, so a budget can't guide decisions.
- Month-end reconciliation is manual and slow.

**P2 — Rental properties have no single system of record.** For each of the three rentals, contracts, tenant details, rent payments, utilities and electricity bills sit in separate documents and accounts.

- I can't quickly confirm whether rent was received in full and on time for each property.
- Contract terms and key dates (renewal, termination notice, deposit) aren't tracked actively and can be missed.
- Utility costs aren't tied to a property, so I can't see the true net income per rental or settle utilities with tenants accurately.

**P3 — Investments are tracked, but not evaluated.** There is no consolidated view of allocation, performance or exposure, and no structured way to get a second opinion before a decision.

- I don't have a reliable picture of total portfolio value and performance over time.
- Rebalancing and other decisions depend on ad hoc research rather than consistent analysis against my goals.

### 1.3 Desired outcomes

| Area | Outcome | Indicative success measure |
|---|---|---|
| Budget and payments | One view of plan vs actual and all upcoming obligations | Zero missed or late payments; monthly upkeep under 20 min |
| Rentals | Each property has a complete record and visible net income | Rent status per property visible at a glance; no missed agreement end dates |
| Investments | Consolidated portfolio view plus agent analysis to support decisions | Portfolio value and allocation current from the latest import; recommendations reviewed monthly |
| Overall | Web and iPhone access to the same data | Core tasks available on both platforms by the beta |

### 1.4 Constraints

- Data enters by CSV import, manual entry, and invoice data from email through n8n (5.3); no live bank or broker connections in the MVP.
- All investments, crypto included, come from one broker: XTB.
- Base currency PLN, plus EUR and USD; first users are in Poland.
- The advisor supports decisions and never executes them: it never moves money or places trades.
- Data is highly sensitive (financial and tenant personal data), so security and privacy are baseline requirements.

## 2. Goals, non-goals and success metrics

The MVP succeeds if I stop using spreadsheets for budgeting, rentals and portfolio tracking, and at least 5 people from my circle keep using KOFI monthly.

### Goals

1. One view of monthly income, spending and savings across all accounts and currencies.
2. One view of portfolio value, allocation and performance, with private advisor guidance.
3. Monthly upkeep (import, categorise, review) takes under 20 minutes; rentals take no more than 5 of them.
4. One view of rent due, rent received and profit per property.

### Non-goals for the MVP

- Live bank or broker connections (CSV only).
- Moving money, payments or trading from the app.
- Investment advice to anyone but the owner. The advisor is private to the owner account, and is changed or blocked before the app is distributed to anyone else.
- Tax filing, tax reports or tax estimates.
- Business or company finance. The Sport Alliance FX dashboard is a separate product with its own PRD.

### Success metrics

| Metric | Target | Measured how |
|---|---|---|
| Monthly active users | 5 of the invited circle after 3 months of beta (advisor not counted) | Sign-in events |
| Monthly upkeep time | Under 20 minutes | Self-reported plus session time |
| Auto-categorisation accuracy | 85% of imported transactions need no correction | Corrections ÷ imported rows |
| Rental P&L lookup | P&L per property for any month within 1 minute | Self-check |
| Spreadsheets retired | Mine, by end of MVP | Self-check |

### Public release criteria

- A few months of stable use.
- My own assessment that KOFI is useful and brings real benefit.
- Similar feedback and usability assessment from the beta users.
- A legal review of the advisor before it is shown to anyone but the owner.

## 3. Target users and personas

Every user keeps separate finances; the owner sets the bar for every requirement and is the only user with the advisor.

| Persona | Who | Needs | Advisor | Tech comfort |
|---|---|---|---|---|
| Owner (power user) | Me: income in several currencies, three rental properties, XTB portfolio | Budget, rentals and portfolio in one view; daily dashboards; advisor guidance with reasoning and sources | Yes | High |
| Family member | Close family, own separate finances | Own budget, simple mobile review and entry | No | Medium |
| Friend / light user | Own separate finances | Simple budget, basic portfolio list | No | Low to medium |

- No shared household budgets.
- UI in English only for the MVP; more languages possibly later.
- First users are in Poland; base currency PLN, plus EUR and USD.
- The alpha has one user (the owner). Family and friends join in the beta.

## 4. Scope, phasing and tiers

The alpha covers budgeting, rentals, core dashboards and the advisor; investing depth, projections and the iPhone app move to the beta. Investing is in the beta mainly because the XTB sample files are deferred: if they arrive by mid-December, XTB import and holdings move into the alpha.

| Capability | Alpha (owner, 31 Dec target) | Beta (family and friends) | Phase 2 | Phase 3 (public) |
|---|---|---|---|---|
| Bank CSV import with saved mappings | Yes | — | — | Wider format library |
| XTB import (stocks, ETFs, crypto) | Only if samples arrive | Yes | Dividends and fees detail | More brokers |
| Transactions, categories, rules, transfers | Yes | — | Smarter suggestions | — |
| Monthly budget limits per category | Yes | — | Envelope or zero- based, goals | — |
| Recurring payments and due this month | Yes, owner- defined | Auto- detection | — | — |
| Core dashboards and personal P&L | Yes | — | More tiles | — |
| Trends, savings balance, investing dashboard | — | Yes | — | — |
| Projections (known items plus run-rate) | — | Yes | Seasonal model | — |
| Rentals: locations, agreements, monthly loop, P&L, dashboards | Yes | — | Rent change inside an agreement, property value and yield | — |
| Portfolio holdings, prices, allocation, FIFO gains | — | Yes | Time-weighted return, benchmarks | — |
| Advisor (owner only) | Yes, without portfolio data until XTB import lands | Portfolio analysis added | Tuning, more sources | Not released without legal review |
| iPhone app (Expo, private distribution) | No; responsive web on the phone | Yes | — | Store release |
| Notifications and alerts | No | No | Budget alerts | Yes |
| Live bank or broker connections | No | No | Evaluate | Via licensed aggregator |
| Billing, onboarding, support | No | No | No | Yes |
| Invoices and bills from email via n8n (5.3) | Yes, from the start | — | Usage charts | — |

Depth in any area may grow during the build, but no Beta item is pulled into the alpha at the cost of an Alpha Must.

## 5. Budgeting

Budgets use simple monthly limits per category. Every transaction has a category (what the money was for, e.g. electricity, leasing, mobile phone, fuel) and a cost type (how it recurs: Fixed, Regular or One-off). The default category tree below is loaded for every new user.

### 5.1 Requirements

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| BUD-01 | Create accounts (bank, card, cash) with a currency; any account can be tagged Savings | Must | Alpha | Balance shows in the account currency and in PLN at the latest NBP Table A rate |
| BUD-02 | View, search and filter transactions | Must | Alpha | Filters by date, account, category, cost type, amount and text combine, and return only matching rows |
| BUD-03 | Category tree (parent and child), editable, each category with a default cost type | Must | Alpha | Default tree in 5.2 loaded for a new user; user can add, rename and merge; a merge moves all transactions and rules to the target |
| BUD-04 | Auto-categorisation rules (payee, text, amount) | Must | Alpha | Rule applies on import and can be re-run on history; a re- run reports how many rows changed |
| BUD-05 | Split a transaction across categories | Should | — | Save is blocked unless splits sum to the original amount |
| BUD-06 | Mark transfers between own accounts | Must | Alpha | Transfers excluded from income, costs and budgets; a transfer seen in two imported accounts counts once |
| BUD-07 | Monthly limit per category | Must | Alpha | Shows limit, actual and remaining per month; rental costs never count against a limit |
| BUD-08 | Monthly overview: income, spending, savings rate, vs previous month | Must | Alpha | Figures match the sum of categorised transactions; previous-month change shown in PLN and % |
| BUD-09 | Trends over 12 months by category | Must | Beta | Chart per category and in total; each month matches BUD-08 for that month |
| BUD-10 | Recurring payments: owner creates one (payee, expected amount, due day, frequency, category) or confirms a detected one | Must | Alpha | Each recurring payment shows its next due date; changing amount or due day updates all future due dates |
| BUD-11 | Manual transaction entry on mobile | Should | — | Entry in under 3 taps from the home screen |
| BUD-12 | Export transactions to CSV | Must | Beta | Re-importing the export adds 0 rows |
| BUD-13 | Due this month: every recurring payment due in the current month, with status paid, due or overdue | Must | Alpha | Shows the invoice amount and due date once an invoice has arrived (BILL-09), otherwise the recurring payment's expected amount; paid when matched payments cover it; due date passed and not covered = overdue; sorted by due date and shown on the home dashboard |
| BUD-14 | Detect recurring payment candidates from imported history | Must | Beta | A payee seen in 3 or more consecutive months with an amount within 10% is suggested; owner confirms (creates a BUD-10 item) or dismisses |

Rental income and rental costs are excluded from personal spending totals and budget limits by default, with a setting to include them. They do appear in the personal P&L (section 6).

### 5.2 Categories and cost types

Category and cost type are separate fields. The category says what the money was for; the cost type says whether it recurs. Each category has a default cost type, which can be changed on a single transaction. Transfers between own accounts are a flag (BUD-06), not a cost type. The three cost types are fixed in the MVP; the categories are editable.

| Cost type | Meaning | Examples | Projection (6.4) |
|---|---|---|---|
| Fixed | Recurring, same amount most periods | Leasing, mobile phone plan, insurance, subscriptions, admin fee, property tax | Last amount on its due date |
| Regular | Recurring, amount varies | Electricity, fuel, groceries, water | 3-month run-rate |
| One-off | Irregular, not expected every month | Travel, repairs, gifts, large purchases | Not forecast; widens the low–high range |

Default category tree, with each category's default cost type:

| Parent | Categories (default cost type) |
|---|---|
| Home | Electricity (Regular), Water (Regular), Home internet (Fixed), Housing fees (Fixed) |
| Transport | Leasing (Fixed), Fuel (Regular), Public transport (Regular), Car service and repairs (One-off) |
| Phone and subscriptions | Mobile phone (Fixed), Streaming and apps (Fixed) |
| Insurance | Car insurance (Fixed), Other insurance (Fixed) |
| Food | Groceries (Regular), Restaurants (Regular) |
| Health | Pharmacy and doctors (Regular) |
| Household | Household goods (Regular) |
| Leisure | Hobbies and sport (Regular), Travel (One-off), Shopping (One-off), Gifts (One-off) |
| Rentals (section 7.2) | Administration fee (Fixed), Internet (Fixed), Property tax (Fixed), Electricity (Regular), Water settlement (One-off), Maintenance (One-off), Other (One-off) |
| Transfers (excluded from P&L) | To savings, To XTB, Card repayment, Deposit received, Deposit returned |

Income sources: Salary, Rental income (rental fee, tenant recharge, deposit retained), Other income, Investment income (dividends and FIFO realised gains, off the home P&L by default).

### 5.3 Invoices and bills (email via n8n)

Bills such as electricity, mobile, car leasing and rental utilities reach KOFI from email. The owner's self-hosted n8n instance (Hostinger) reads invoice emails, extracts the fields with an AI model, and posts them to one Supabase Edge Function. This runs from the alpha.

**Core rule: an invoice is an obligation, not a cost.** It records what is owed, to whom and by when. Only the bank transaction that pays it counts in the budget and P&L, so a bill is never counted twice.

| Table | Purpose | Key fields |
|---|---|---|
| billers | Who bills the owner: electricity supplier, mobile operator, leasing company | Name, tax ID (NIP), payee bank account, default category, default cost type, default location, recharge-to-tenant default, linked recurring payment |
| invoices | One row per bill | Biller, invoice number, issue date, due date, period from–to, net, VAT and gross amount, currency, transfer title, payee account, category, cost type, location (optional), recharge flag, usage quantity and unit (kWh, m³; optional), source reference, review flag |
| invoice_payments | Links invoices to the bank transactions that pay them, many- to-many | Invoice, transaction, amount applied, matched by (auto or manual), matched at |
| ingest_events | Raw log of every request from n8n | Source, received at, payload (JSON), result (accepted, duplicate, rejected), error |

Recurring payments (BUD-10) gain an optional biller link. Invoice status is calculated, never sent by n8n: Open, Partly paid, Paid, Overdue (due date passed, not fully paid) or Cancelled (set by hand).

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| BILL-01 | Ingest endpoint for n8n: one Edge Function with its own secret | Must | Alpha | A valid payload creates one invoice and one ingest event; an invalid one is rejected with field-level errors and logged; a request without the secret is refused |
| BILL-02 | Idempotent ingestion | Must | Alpha | The same biller and invoice number sent twice creates one invoice; the second is logged as a duplicate |
| BILL-03 | Billers with defaults | Must | Alpha | A new biller is created on its first invoice and flagged for review; later invoices inherit its category, cost type, location and recharge defaults |
| BILL-04 | Invoice list with filters and status | Must | Alpha | Filters by status, biller, due date and location; status follows the rules above |
| BILL-05 | Auto-match invoices to bank transactions | Must | Alpha | Matched when payee account matches or the invoice number is in the transfer title, amount within 0.01 PLN, and paid date within 10 days of the due date; anything weaker goes to the review queue |
| BILL-06 | Manual match and unmatch, partial payments, one transfer paying several invoices | Must | Alpha | Amounts applied to an invoice never exceed its gross amount; status updates immediately |
| BILL-07 | Review queue for extraction quality | Must | Alpha | An invoice is flagged when net + VAT ≠ gross (±0.01), due date is before issue date, the biller is new, or currency is not PLN, EUR or USD; owner can correct fields before accepting |
| BILL-08 | Rental bills create the tenant recharge | Must | Alpha | An invoice with a location and the recharge flag creates the expected tenant recharge for the agreement in force; with no agreement it is a vacancy cost and creates no recharge |
| BILL-09 | Invoices feed Due this month (BUD-13) | Must | Alpha | An invoice from a biller with a recurring payment replaces that period's expected placeholder; the item never appears twice |
| BILL-10 | Source reference instead of stored PDF | Must | Alpha | Each invoice links back to its source email; no invoice PDF is stored in KOFI |
| BILL-11 | Usage tracking (kWh, m³) | Should | — | Usage per location and period shown as a chart when invoices carry it |
| BILL-12 | Manual invoice entry | Should | — | Same validation and review rules as BILL-07 |

Payload contract for n8n. Required: source, external_id, biller_name, invoice_number, issue_date, due_date, gross_amount, currency. Everything else is optional.

`{` `"source": "email",` `"external_id": "msg-18c2f...",` `"biller_name": "PGE Obrót",` `"biller_tax_id": "1234567890",` `"invoice_number": "FV/2026/11/12345",` `"issue_date": "2026-11-05",` `"due_date": "2026-11-20",` `"period_start": "2026-10-01",` `"period_end": "2026-10-31",` `"gross_amount": 412.37,` `"net_amount": 335.26,` `"vat_amount": 77.11,` `"currency": "PLN",` `"transfer_title": "FV/2026/11/12345",` `"payee_account": "PL00...",` `"usage_quantity": 286,` `"usage_unit": "kWh",` `"location_hint": "Mokotów 2-room",` `"document_ref": "email:msg-18c2f..."` `}`

The n8n workflow (email trigger, AI extraction, POST to the endpoint) lives outside the app, but its exported JSON is versioned in the repo under `integrations/n8n/` .

## 6. Dashboards and reporting

Dashboards are the daily entry point, in the style of a sports app. The home screen leads with three numbers: savings, spending and rental profit. Every report uses one personal P&L on a cash basis in PLN.

### 6.1 Reporting model

- **Personal P&L:** income minus costs equals net result. Transfers between own accounts are never income or cost.
- **Rentals in the personal P&L:** rental income and rental costs are included, with tenant- repaid utility bills netted so they don't inflate both sides. The rental P&L (section 7) still shows them gross per location.
- **Deposits** never enter any P&L, except the retained part (section 7).
- **Spending headline and budgets** exclude rental costs by default; rental profit is its own headline.
- **Currency:** each transaction converts to PLN at the NBP Table A rate of its date; balances use the latest rate.
- **Period switcher (all dashboards):** month, last 6 months, year to date, calendar year, overall. Every headline number is compared with the previous period.

### 6.2 Metric definitions

| Metric | Formula | Notes |
|---|---|---|
| Income | Sum of income transactions in the period | Transfers excluded |
| Costs | Sum of cost transactions in the period | Transfers excluded; tenant-repaid utilities netted |
| Net result (savings) | Income − Costs | Positive = surplus |
| Savings rate | Net result ÷ Income | Compared with the savings goal (DSH-12) |
| Cost-to-income ratio | Costs ÷ Income | Shown in % |
| Spending | Costs excluding rental costs | Home headline; coloured against budget |
| Savings balance | Sum of latest balances of accounts tagged Savings | Shows the as-of date of the latest import |
| Investment value | XTB cash + holdings × latest price | Within 0.5% of the XTB statement |
| Run-rate | Average monthly amount over the last 3 closed months | Used by projections |

### 6.3 Requirements

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| DSH-01 | Home dashboard: savings, spending and rental profit headlines, plus budget status, income vs spending, payments due this month (BUD-13), rental overview, portfolio value | Must | Alpha | Loads in under 2 s; every tile drills down to its transactions. Alpha: spending is green under 80% of total monthly limits, amber 80–100%, red above 100%; pace is added by DSH-24 |
| DSH-02 | Period switcher: month, last 6 months, YTD, calendar year, overall | Must | Alpha | All tiles on the page change together with the selected period |
| DSH-03 | Year-to-date income, spending and savings | Must | Alpha | Matches the sum of categorised transactions from 1 January |
| DSH-04 | Comparison with the previous period on every headline number | Must | Alpha | Change shown in PLN and % against the same-length period before |
| DSH-05 | Budget progress per category for the month | Must | Alpha | Shows limit, spent, remaining, and a warning colour above 80% of the limit |
| DSH-06 | Rental summary tile: rent due, received, overdue, total rental profit | Must | Alpha | Profit matches RNT-12 for the selected period; tap opens the portfolio overview (RNT-14) |
| DSH-07 | Investing dashboard: value, return, allocation, realised gains (FIFO) | Must | Beta | Values match the holdings and performance views |
| DSH-08 | Savings and net worth progress over time | Should | — | Monthly chart from budget accounts and portfolio |
| DSH-09 | Streak and goal tiles, e.g. months within budget | Could | — | Count updates after each month closes |
| DSH-10 | Dashboard works on a phone screen as a summary view | Must | Alpha | Home tiles readable at 390 px width without horizontal scrolling (responsive web in the alpha, iPhone app in the beta) |
| DSH-11 | Top spending categories ranked highest to lowest | Must | Alpha | Shares sum to 100%; tapping a category lists its transactions |
| DSH-12 | Savings goal as a target % of income | Must | Alpha | Owner sets the %; tile shows actual savings rate against target for the period |
| DSH-13 | Every cost transaction has one cost type: Fixed, Regular or One-off (5.2) | Must | Alpha | Type defaults from the category and can be changed per transaction; the three type totals sum to total costs |
| DSH-14 | Costs by type, then category, then transaction | Must | Alpha | Totals reconcile at every drill- down level; transfers excluded |
| DSH-15 | Income by source | Must | Alpha | Matches the sum of income transactions; investment income behind a toggle, off by default |
| DSH-16 | Personal P&L statement: income by source, personal costs by cost type, rental costs as their own line, net result, savings rate | Must | Alpha | Net result = income − costs; rental income and costs included; tenant-repaid utilities netted |
| DSH-17 | Income-to-cost bars per month with net result line and cost-to-income ratio | Must | Beta | One bar pair per month in the period; ratio shown in % |
| DSH-18 | Savings balance tile with as- of date and change vs previous period | Must | Beta | Flagged stale when the newest import is older than 7 days |
| DSH-19 | Investment account tile linking to the investing dashboard | Must | Beta | Within 0.5% of the XTB statement; as-of date shown |
| DSH-20 | 12-month trend charts for income and costs with 3- month rolling average | Must | Beta | Direction arrow shows when the rolling average moves more than 5% |
| DSH-21 | Comparison with the same period last year | Should | — | Shown only when that period has data; delta in PLN and % |
| DSH-22 | Income and cost projection (6.4) for month end, year end and 12 months | Must | Beta | Projected and actual on one chart, forecast dashed with low–high range |
| DSH-23 | Projected net result and year-end savings rate vs savings goal | Must | Beta | Tile states on track or off track against DSH-12 |
| DSH-24 | Spending pace: month-to- date costs vs forecast month end and budget | Must | Beta | Drives the green, amber or red state of the spending headline |
| DSH-25 | Projection assumptions and forecast accuracy for closed months | Should | — | Each projected line names its source; accuracy shown as % error per month |
| DSH-26 | Custom date range | Should | — | All tiles and charts follow the custom range |
| DSH-27 | Export the P&L for a period to CSV and PDF | Could | — | Export totals match the on- screen P&L |
| DSH-28 | Seasonal projection | Won't (MVP) | — | Revisit after 12 months of data |

### 6.4 Projection method (Beta)

Known items plus run-rate. It needs 3 months of history and the recurring items from BUD-10.

1. Horizons: rest of the current month, to 31 December, and the next 12 months.
2. Income: salary and rent from recurring items and active rental agreements, stopping at agreement end dates.
3. Fixed costs: recurring payments (BUD-10) at their last amount on their due date, annual items included.
4. Regular costs: 3-month run-rate per category.
5. One-off costs are not forecast. The low–high range comes from the minimum and maximum of the last 6 months of Regular and One-off costs per category.
6. Closed months replace the forecast with actuals; the forecast is recalculated after each import.

## 7. Rentals

Each rental location is its own profit centre, with monthly and yearly P&L on a cash basis in PLN. Money attaches to the location, with an optional link to the agreement in force, so vacancy costs and property tax are never lost. Rentals read and enrich the shared transaction ledger; there is no second ledger.

Fixed facts: three locations, all in PLN, no mortgage. The owner pays every utility bill and tenants repay each recharged bill in full. Usually one or two tenants per agreement.

### 7.1 Data model

| Entity | Key fields and rules |
|---|---|
| Location | Name (required, unique per user), address (required, one free-text field), status Active or Archived, notes. Archived locations keep history and drop out of current views. |
| Rental agreement | Location (required), tenants (1..n), start date, duration in months, end date (= start + duration − 1 day, editable, empty = open-ended), status Draft, Active or Ended (derived from dates, manual override for early termination), monthly rent, rent due day (default 10), deposit amount, deposit received date, deposit settlement (returned amount, retained amount, date), expected costs (one row per cost category: monthly amount, frequency, recharged yes or no), contract PDF. Two agreements on one location never overlap. |
| Tenant | Full name (required), email and phone (optional). Nothing else: tenant data is third-party personal data under GDPR. |
| Rental transaction | A normal budget transaction with rental fields: location (required), agreement (auto-filled when the paid date falls inside one), rental category, amount (positive; the category sets income or cost), paid date (sets the P&L month), period covered (optional), status Expected or Paid. |

### 7.2 Rental categories

| Category | P&L type | Notes |
|---|---|---|
| Rental fee | Income | Monthly rent from the agreement |
| Tenant recharge | Income | Tenant repayment of a recharged cost |
| Deposit retained | Income | Only the part kept at settlement |
| Electricity | Cost | Usually recharged |
| Administration fee | Cost | Includes heating |
| Water settlement | Cost | Refunds and top-ups from the administrator |
| Internet | Cost |  |
| Property tax | Cost | Annual, paid in instalments |
| Maintenance | Cost | Repairs and upkeep |
| Other | Cost | Free-text note required |
| Deposit received / returned | Not P&L | Balance movement only |

### 7.3 Requirements

The monthly loop is the core: KOFI generates expected entries from each active agreement, and the owner confirms the actual amounts. Rentals take no more than 5 of the 20 monthly upkeep minutes.

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| RNT-01 | Create, edit and archive a location | Must | Alpha | Name unique per user; an archived location keeps its history and disappears from current views and pickers |
| RNT-02 | Create an agreement with tenants, start, duration, end, rent, due day and deposit | Must | Alpha | Save requires location, at least one tenant, start date, duration or end date, and rent; due day defaults to 10 |
| RNT-03 | Derive end date from start date and duration, and the reverse | Must | Alpha | End = start + duration − 1 day; editing the end date recalculates duration; open- ended is allowed |
| RNT-04 | Block overlapping agreements on one location | Must | Alpha | Saving an overlapping agreement is blocked and the message names the agreement it overlaps |
| RNT-05 | Add one or more tenants to an agreement | Must | Alpha | Tenant stores full name and optional email and phone, nothing more |
| RNT-06 | Expected costs per agreement with a recharge flag per category | Must | Alpha | Each row has amount, frequency and recharge yes or no; a recharged row also generates an expected tenant recharge |
| RNT-07 | Record actual income and costs per location, manually or from CSV import | Must | Alpha | Entry requires location, category, amount and paid date; agreement auto-fills when the paid date is inside one |
| RNT-08 | On day 1 of each month, generate expected entries (rent, recurring costs, recharges) for every active agreement | Must | Alpha | Running the job twice creates no duplicates; owner can confirm, edit and mark each entry paid; Ended agreements generate nothing after their end date |
| RNT-09 | Outstanding items: rent or recharges expected but not received after the due day | Must | Alpha | Each item shows location, tenant, amount and days overdue |
| RNT-10 | Record costs on a location with no active agreement | Must | Alpha | The cost counts in the location P&L and in vacancy cost |
| RNT-11 | Deposit tracking per agreement | Must | Alpha | Shows received, held, returned and retained; held = received − returned − retained; only retained enters P&L |
| RNT-12 | Monthly P&L per location (7.4) | Must | Alpha | Equals the 7.4 formula over Paid transactions by paid date; Expected entries never count |
| RNT-13 | Yearly P&L per location, per calendar year | Must | Alpha | Equals the sum of the 12 monthly figures; shows the yearly metrics in 7.4 |
| RNT-14 | Location dashboard and portfolio overview (7.5) | Must | Alpha | Every Must block in 7.5 is shown and each number drills down to its transactions |
| RNT-15 | Warn 60 days before an agreement ends | Should | — | The agreement appears in portfolio alerts from day 60 before its end |
| RNT-16 | Auto-assign imported bank lines to a location and category by rule | Should | — | A rule on payee or transfer title assigns both on import; unmatched lines go to the review queue |
| RNT-17 | Attach the contract PDF to an agreement | Should | — | Stored in a private bucket, opened only by the owner, deleted with the agreement or the account |
| RNT-18 | Rent change inside an agreement | Won't (MVP) | — | An indexation means ending the agreement and creating a new one |
| RNT-19 | Export yearly P&L per location to CSV | Should | — | CSV totals equal the on- screen yearly P&L |
| RNT-20 | Income tax estimate on rental income | Won't (MVP) | — | — |
| RNT-21 | Normalised monthly view spreading annual costs over 12 months | Could | — | Cash view stays the default |

### 7.4 P&L rules

Net profit per location per month is income received minus costs paid in that month, by paid date. Only Paid transactions count; Expected entries show as outstanding.

`\text{Net profit}_{L,m} = (\text{Rental fee} + \text{Tenant recharge} +` `\text{Deposit retained}) - (\text{Electricity} + \text{Admin fee} +` `\text{Water settlement} + \text{Internet} + \text{Property tax} +` `\text{Maintenance} + \text{Other})`

L = location, m = calendar month. Yearly figures are the sum of the 12 months, plus these metrics:

| Metric | Definition |
|---|---|
| Net margin | Net profit ÷ income, in % |
| Occupancy | Days covered by an active agreement ÷ days in the year, in % |
| Vacancy cost | Costs paid in months with no active agreement |
| Recharge balance | Recharged costs paid − tenant recharges received; should be 0 |
| Cost mix | Each cost category as a % of total costs |
| Best and worst month | Highest and lowest monthly net profit |
| Change vs previous year | Net profit and income, absolute and % |

Edge cases:

- **Recharged costs:** the full bill counts as a cost and the repayment as income; both stay visible so a missing repayment shows in the recharge balance.
- **Late payment:** November rent paid on 3 December counts in December; the period- covered field keeps the link to November.
- **Partial month:** rent is generated only if the agreement sets a pro-rata amount; KOFI does not pro-rate automatically.
- **Early termination:** status Ended with an earlier end date stops future expected entries from that date.

### 7.5 Dashboards

Both use the main period switcher, each period compared with the previous one.

| Block | Content | Priority |
|---|---|---|
| Location: header | Name, address, agreement status, tenant names, days to agreement end | Must |
| Location: headline numbers | Net profit, income, costs, net margin, with change vs previous period | Must |
| Location: monthly trend | Income and cost bars per month, net profit line, last 12 months | Must |
| Location: cost breakdown | Costs by category in PLN and % | Must |
| Location: monthly P&L table | One row per month, each category, net profit; drill- down to transactions | Must |
| Location: outstanding | Rent and recharges expected but not received | Must |
| Location: deposit | Amount held, received date, settlement status | Must |
| Location: occupancy | Occupied vs vacant days, vacancy cost | Must |
| Location: yearly comparison | Net profit, income, costs per calendar year side by side | Should |
| Location: agreement history | All agreements with dates, tenants and rent | Should |
| Portfolio: totals | Net profit, income, costs across all locations | Must |
| Portfolio: location ranking | Locations by net profit, with margin and occupancy | Must |
| Portfolio: alerts | Outstanding payments, agreements ending within 60 days, recharge balance not zero | Must |
| Portfolio: stacked trend | Monthly net profit per location, last 12 months | Should |

### 7.6 Integration with the rest of KOFI

- **Budgeting:** a transaction tagged with a location and rental category is a rental transaction; it keeps its budget category. Rental money is excluded from personal spending totals by default (section 5).
- **CSV import:** rules (RNT-16) assign location and category during import; unmatched lines go to the normal review queue.
- **Dashboards:** total rental net profit is one of the three home headlines.
- **Advisor:** read-only access to rental P&L and occupancy.
- **Security:** same Supabase project and row-level security; tenant data follows section 12.

## 8. Investing

XTB is the single source for stocks, ETFs and crypto; gains use FIFO. All investing Musts are Beta because the XTB sample files are deferred; they move to Alpha if samples arrive by mid-December.

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| INV-01 | Portfolios (broker accounts) with a currency | Must | Beta | Several portfolios per user |
| INV-02 | Import XTB history: buy, sell, dividend, fee, deposit, withdrawal, for stocks, ETFs and crypto | Must | Beta | Holdings rebuilt from the fixture history match the XTB statement: quantities exact, value within 0.5% |
| INV-03 | Holdings view: quantity, cost basis, market value, unrealised gain | Must | Beta | Values shown in instrument currency and PLN |
| INV-04 | Daily price updates for listed instruments | Must | Beta | Prices no older than 1 trading day |
| INV-05 | Manual assets (savings, other) | Should | — | Value updated by hand, with date |
| INV-06 | Allocation by asset class, region, currency | Must | Beta | Percentages sum to 100% |
| INV-07 | Performance: total and per- period return | Should | — | Within 0.5% of the XTB statement for the same period; time-weighted return and benchmarks in Phase 2 |
| INV-08 | Net worth over time (budget accounts plus portfolios) | Should | — | Monthly snapshot chart |
| INV-09 | Realised gains per year using FIFO | Must | Beta | Lots matched oldest first; totals reconcile with the trade history |
| INV-10 | Watchlist | Must | TBD | To be defined later, together with its price source |
| INV-11 | Crypto holdings with daily prices | Must | Beta | Quantity, cost basis and value in PLN |
| INV-12 | Price source covering listed instruments and crypto | Must | Beta | Prices no older than 1 trading day, crypto no older than 24 hours |

The price provider is chosen once the XTB sample shows which instruments and exchanges are held. The watchlist (INV-10) is defined later, together with its price source.

## 9. Investment advisor (owner only)

A lead agent and four sub-agents give the owner guidelines, hints and opportunities with reasoning and sources. The advisor has read-only access to the owner's own data, no credentials, no raw files, and no tool that can trade or move money. It must work with no portfolio data: market analysis, single-stock analysis, watchlist and ideas. All advisor Musts are Alpha.

### 9.1 Agents

| Agent | Job | Reads | Output |
|---|---|---|---|
| Lead advisor | Plans the work, merges results, answers the owner | Sub-agent outputs, owner goals and limits | Final guidance with reasoning |
| Market and macro analyst | Tracks the wider picture; Elliott wave as one technique | Market data, news and macro via web search | Dated market summary with sources |
| Portfolio analyst | Checks the owner's own position | Holdings, performance, allocation, budget and rental summaries | Concentration, currency and risk findings |
| Opportunity scout | Finds candidate ideas | Market data, watchlist, owner limits, web search | Ideas with thesis, risks, sources |
| Risk and compliance checker | Reviews every output before release | All drafts | Approved, edited or blocked output |

### 9.2 Requirements

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| ADV-01 | Advisor visible and callable only for the owner account | Must | Alpha | Other users see no advisor screen and the API refuses their calls |
| ADV-02 | Lead agent takes a question or runs a review and coordinates the four sub- agents | Must | Alpha | Each answer lists which sub- agents contributed |
| ADV-03 | Market and macro analyst, Elliott wave counts as one technique | Must | Alpha | Summary cites sources with dates; wave counts show their reasoning and are labelled one interpretation, not a forecast |
| ADV-04 | Portfolio analyst: allocation, concentration, currency exposure, performance | Must | Alpha | Figures match the holdings and performance views; with no holdings it says so and answers single-stock questions instead |
| ADV-05 | Opportunity scout: ideas that fit the portfolio and stated goals | Must | Alpha | Each idea has a thesis, key risks and at least one dated source |
| ADV-06 | Risk and compliance checker reviews every output before it is shown | Must | Alpha | Unsourced claims are flagged or removed; every answer carries a not-financial-advice notice |
| ADV-07 | Every recommendation shows its reasoning and sources | Must | Alpha | Reasoning and links open from the recommendation |
| ADV-08 | Owner sets goals and limits: horizon, risk level, max position size, exclusions | Should | — | Ideas outside the limits are not proposed; values entered in settings at first use |
| ADV-09 | Advisor never places trades or moves money | Must | Alpha | No trading, payment or write capability exists in the agent tools |
| ADV-10 | Advice history stored and searchable | Should | — | Past recommendations listed with date and inputs used |
| ADV-11 | Weekly digest of hints and opportunities | Could | — | Digest appears in the app every week |
| ADV-12 | Read-only access to the owner's own data; no credentials or raw files sent to the model | Must | Alpha | A log of agent inputs shows only derived data (summaries, holdings, P&L), never credentials, files or other users' data |
| ADV-13 | Advisor works without portfolio data | Must | Alpha | Market and single-stock answers are produced with holdings empty; watchlist analysis follows once INV-10 is defined |
| ADV-14 | Scheduled reviews every Wednesday and Friday by default, plus runs on request | Must | Alpha | A review appears in the app on each scheduled day; on- request runs work any time; owner can edit the schedule |
| ADV-15 | Market analyst and opportunity scout use Claude's web search tool for news and macro data | Must | Alpha | Every cited source has a URL and a date; searches per run are capped by a setting |

Cost control: a monthly spending limit is set in the Anthropic Console, and each run has a search cap (ADV-15). The advisor runs on the owner's personal Anthropic account.

## 10. Data import and data model

Data enters the MVP three ways: CSV import (bank files for budgeting and rentals, one XTB parser for investments, open to more brokers), manual entry, and invoice data from email through n8n (5.3). The first import loads 12 months of bank history (files to be provided).

### 10.1 Import requirements

| ID | Requirement | Priority | Tier | Acceptance criterion |
|---|---|---|---|---|
| IMP-01 | Upload a CSV on the web; iPhone file picker in the beta | Must | Alpha | A 5,000-row file uploads and imports; the file is deleted from storage when the import completes or fails |
| IMP-02 | Column mapping with preview; mapping saved per bank | Must | Alpha | A second file from the same bank imports with no manual mapping |
| IMP-03 | Handle date formats, decimal commas and encodings (UTF- 8, Windows-1250) | Must | Alpha | Fixture files with DD.MM.YYYY dates, decimal commas and Windows-1250 encoding import with correct dates, amounts and Polish characters |
| IMP-04 | Duplicate detection when files overlap | Must | Alpha | Re-importing the same file adds 0 rows; an overlapping file adds only the new rows |
| IMP-05 | Import summary: rows added, skipped, needing review | Must | Alpha | Added + skipped + needing review = rows in the file |
| IMP-06 | Undo a whole import batch | Should | — | Undo removes every row of that batch and nothing else |
| IMP-07 | XTB parser for stocks, ETFs and crypto; parser design open to more brokers | Must | Beta | Blocked on XTB sample files; acceptance as INV-02 |

Duplicate key (proposed): account + date + amount + normalised description, plus the bank's own transaction reference when the file has one.

### 10.2 Core entities

| Entity | Key fields |
|---|---|
| User | Base currency (PLN), language, owner flag (advisor access) |
| Account | Type, institution, currency, Savings tag |
| Transaction | Date, amount, currency, PLN amount, payee, description, category, cost type, transfer flag, import batch; rental fields per 7.1 |
| Category | Name, parent, default cost type (Fixed, Regular, One-off) or income source |
| Rule | Match conditions (payee, text, amount), target category, optional location and rental category |
| Budget | Category, month, limit |
| Savings goal | Target % of income |
| Recurring item | Payee, expected amount, due day, frequency, category, next due date, source (owner-defined or detected) |
| Location, Rental agreement, Tenant | Per 7.1; agreement–tenant is many-to-many |
| Expected cost | Agreement, rental category, amount, frequency, recharged flag |
| Contract file | Agreement, storage path (private bucket) |
| Instrument | ISIN or ticker, exchange, currency, asset class (crypto included) |
| Trade | Portfolio, instrument, type, quantity, price, fees, date |
| Tax lot | Instrument, buy date, quantity, remaining quantity, cost (FIFO) |
| Price | Instrument, date, value, source |
| FX rate | Currency, date, rate, source (NBP Table A) |
| Watchlist item | Instrument, added date, added by (owner or advisor suggestion) |
| Advisor goals | Horizon, risk level, max position size, exclusions |
| Advisor run | Date, trigger (schedule or request), question, sub-agents used, searches used |
| Recommendation | Run, instrument, thesis, risks, sources, status |
| Import batch | File name, mapping used, row counts, status |
| Mapping | Institution, column map, date format, decimal separator, encoding |
| Biller, Invoice, Invoice payment, Ingest event | Per 5.3 |

## 11. Platforms and UX

The web app is the workbench (import, categorise, analyse); the iPhone app is the glance- and-capture companion. In the alpha the web app is used on the phone through the browser; the native iPhone app (Expo, private distribution through TestFlight) ships in the beta.

| Task | Web | iPhone (beta) |
|---|---|---|
| CSV import and mapping | Primary | Basic (file picker) |
| Categorising and rules | Primary | Quick review queue |
| Dashboards | Full | Summary view (DSH-10) |
| Rentals | Full management | Due payments, mark as paid, add a cost |
| Portfolio and net worth | Full analysis | Summary and holdings list |
| Advisor (owner only) | Full | Read latest guidance |
| Manual transaction entry | Yes | Primary |
| Settings and export | Yes | Limited |

UX principles:

- PLN totals everywhere, original currency one tap away.
- Every number drills down to the transactions behind it.
- Dark mode and privacy mode (hide amounts) from day one.
- iPhone only for the MVP; Android possibly later. No offline mode.

## 12. Non-functional requirements

KOFI holds financial data and tenant personal data from the first alpha day, so security and GDPR requirements are Musts even for a single user.

| ID | Area | Requirement | Priority | Tier |
|---|---|---|---|---|
| NFR-01 | Authentication | Email and password with MFA in the alpha; passkeys and biometric unlock on iPhone in the beta | Must | Alpha |
| NFR-02 | Isolation | Row-level isolation per user, enforced in the database and covered by automated tests | Must | Alpha |
| NFR-03 | Encryption and files | TLS in transit, encryption at rest. Uploaded CSVs deleted after import. Contract PDFs are the only stored files: private bucket, per-user access, deleted with the account | Must | Alpha |
| NFR-04 | Hosting | EU data residency for the database, file storage and server-side functions | Must | Alpha |
| NFR-05 | GDPR | Data export and full account deletion by the user; privacy notice | Must | Beta |
| NFR-06 | Backup | Daily backups with a tested restore. Supabase Free does not cover this (unverified): a nightly database dump to private storage in the alpha, or a move to Supabase Pro before the beta | Must | Alpha |
| NFR-07 | Performance | Import of 5,000 rows under 30 s; screens load under 2 s | Should | — |
| NFR-08 | Audit | Log of imports, rule changes, sign-ins and advisor runs | Should | — |
| NFR-09 | Privacy | No third-party analytics or ad trackers | Must | Alpha |
| NFR-10 | Secrets | The Anthropic API key and service keys live only server-side, never in a client bundle | Must | Alpha |
| NFR-11 | Cost control | Monthly spending limit in the Anthropic Console; per-run search cap (ADV-15) | Must | Alpha |
| NFR-12 | Ingestion security | n8n holds only the ingest secret for BILL-01, never the service-role key; the secret can be rotated without a redeploy; ingest requests are logged | Must | Alpha |
| NFR-13 | Invoice processing | The n8n server runs in the EU; the AI model that reads invoices is named in CLAUDE.md, called under terms that exclude training on submitted data; n8n keeps no invoice copies after posting | Must | Alpha |

Regulatory note (unverified; confirm with counsel before Phase 3): tracking-only features with user-uploaded data should stay outside payment-services and investment-advice licensing. Keeping the advisor private to the owner avoids personal recommendations to third parties. Live bank connections under PSD2 need an account-information licence or a licensed aggregator.

## 13. Technical architecture and build approach

One TypeScript monorepo: a Next.js web app on Vercel, an Expo iPhone app in the beta, and a Supabase backend in an EU region. The advisor calls Claude through the API from the back end only. Everything runs on the owner's personal accounts.

KOFI architecture · 2 clients, 1 API, advisor read-only

All user data passes through the API, which enforces per-user access; invoice data arrives from n8n through the ingest endpoint; prices and FX rates are the only data KOFI fetches itself, and the advisor reads but never writes.

### 13.1 Decisions

| Layer | Decision | Status | Why and constraints |
|---|---|---|---|
| Web client | Next.js on Vercel Hobby, functions pinned to an EU region | Chosen | Hobby is for personal, non- commercial use only and caps function duration at 300 s (Vercel Hobby plan); move to Pro before any public release |
| iPhone client | Expo, sharing TypeScript domain logic with the web | Chosen, beta | Private distribution through TestFlight; needs an Apple Developer account |
| Backend | Supabase: Postgres, auth, row-level security, storage, EU region | Chosen | Free plan while building. Free projects pause after 7 days of low activity (Supabase pausing); the daily FX job keeps it active |
| Scheduled jobs | Daily NBP and price fetch, monthly rental entries (RNT-08), Wed/Fri advisor reviews | Chosen | Run from the back end on a schedule, not from the browser |
| Advisor | Lead plus four sub-agents on Claude through the API, called server-side | Chosen | Each run is split into one step per sub-agent with state in Postgres, so no single call hits a platform time limit |
| News for the advisor | Claude's web search tool | Chosen | Per-run search cap (ADV-15) |
| FX rates | NBP Table A, daily | Chosen | Free; PLN is the base currency |
| Market prices | Provider for stocks, ETFs and crypto | Open | Chosen after the XTB sample (section 16) |
| Accounts | Owner's personal GitHub, Vercel, Supabase, Anthropic and Apple accounts | Chosen | Private project holding family data; never the company seat |
| Invoice feed | Self-hosted n8n on Hostinger reads invoice emails, extracts fields with an AI model, posts to a Supabase Edge Function | Chosen | Validation, de-duplication and matching live in the app, not in n8n; server location and AI model to confirm (NFR-13) |

### 13.2 Repo layout

`kofi/` `apps/web/          Next.js web app` `apps/mobile/       Expo iPhone app (beta)` `packages/core/     domain logic: P&L, FIFO, FX, import parsing, projections` `supabase/          migrations, row-level security policies, database tests,` `scheduled functions` `fixtures/          sample import files and expected results (section 15)` `docs/PRD.md        this document` `CLAUDE.md          stack, conventions, definition of done`

### 13.3 Build approach with Claude Code

- Each requirement ID becomes a task; its acceptance criterion becomes at least one automated test.
- Money and P&L rules live in `packages/core`  as pure functions, so they are tested without a database.
- Every table gets row-level security in its first migration, with a test that one user cannot read another user's rows.
- Definition of done: tests for the ID pass, row-level security tested, no secrets in client code, PRD section updated if the behaviour changed.

## 14. Release plan

The alpha goes live for the owner by 31 Dec 2026; its gate (one full month of real data) can close at the earliest in late January 2027. Each build phase ends with a gate before the next starts.

1. **PRD sign-off** (this document). Gate: every Must has an ID, a tier and a testable acceptance criterion.
2. **Repo scaffold.** Monorepo, `CLAUDE.md` , Supabase EU project, Vercel linked, CI running tests. Gate: an empty app deploys and preview deploys work.
3. **Data model and row-level security.** Migrations for section 10.2. Gate: isolation tests pass.
4. **Vertical slice.** Sign-in, account, bank CSV import, transaction list. Gate: a real bank file imports correctly and re-importing it adds no rows.
5. **Alpha feature slices.** Budgeting, rentals, core dashboards. Gate: Alpha acceptance tests pass.
6. **Advisor.** Lead agent, four sub-agents, schedule, cost caps. Gate: on-request and scheduled runs produce sourced, checked output.
7. **Alpha live** (owner only, target 31 Dec 2026). Gate: one full month of real data without the spreadsheet.
8. **Beta** (family and friends). iPhone app via TestFlight, investing, projections, GDPR export and deletion. Gate: section 2 success metrics met for 3 months.
9. **Public decision.** Go or no-go on Phase 3 against the public release criteria, including the advisor legal review and plan upgrades (Vercel Pro, Supabase Pro).

## 15. Test fixture plan

Real sample files are deferred, so the build starts on synthetic fixtures that Claude Code generates from the rules in this PRD; each is replaced by the anonymised real file when it arrives. A fixture always comes with its expected result, or it only proves that something imported.

| Fixture | Proves | Expected result from | Status |
|---|---|---|---|
| One CSV per bank and card account, 2–3 months | IMP-01, IMP-02, IMP-03, IMP-05 | Bank closing balance and row count per file | Synthetic now; real files later |
| Overlapping pair from one account (e.g. Sep– Oct and Oct–Nov) | IMP-04 | Row count of the union | Synthetic now; real files later |
| Transfer between own accounts, seen in both files | BUD-06 | Transfer counted once, excluded from P&L | Synthetic now; real files later |
| Foreign-currency card payment (EUR or USD) | BUD-01, section 6.2 | PLN amount at the NBP Table A rate of the date | Synthetic now; real files later |
| One month from the current spreadsheet | BUD-08, DSH-16 | Owner's income, spending and savings totals for that month | Later |
| 12 months of bank history | DSH-21, projections (6.4) | Monthly totals per category | Later |
| Rental test set: one location, two agreements with a vacancy gap, recharged bills, deposit settlement | RNT-04, RNT-08 to RNT-13 | Hand-calculated monthly and yearly P&L in the fixture | Synthetic, written with the rentals slice |
| XTB exports (all types) plus a statement | IMP-07, INV-02, INV-03, INV-09, DSH-19 | XTB statement holdings and value on a date | Deferred |
| Invoice payloads: one per bill type (electricity, mobile, leasing, rental utility), plus a duplicate, a malformed one and one with net + VAT ≠ gross | BILL-01 to BILL-09 | Fields checked against the source invoice; expected status and match per payload | Synthetic now; real n8n output later |

Rules for real files:

1. Anonymise in a plain-text editor, never in Excel or Numbers, which change encoding, dates and decimal commas.
2. Replace names, IBANs and account and card numbers consistently (e.g. ACCOUNT_A); keep amounts, dates, merchants and headers.
3. Keep the original encoding.
4. Name files `bank_accounttype_YYYY-MM_to_YYYY-MM.csv` .
5. Store them only in `fixtures/`  in the personal repo.

## 16. Risks, decisions and open items

The biggest risks are the alpha date, CSV upkeep going stale, and advisor output being trusted without checking. No open item blocks Phase 2.

### 16.1 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Alpha scope vs 31 Dec date | Alpha slips | Alpha and Beta tiers; investing and projections already in the beta |
| Bank or XTB changes its file format | Imports break | Saved mappings, clear error report, fixture test suite |
| Monthly import feels like a chore | Users drop off | Mapping reuse, review queue, rules |
| Advisor gives wrong or unsourced guidance | Poor investment decisions | Risk and compliance checker, sources on every claim, not- financial-advice notice |
| Agent API cost grows | Unplanned spend | Console spending limit and per-run search cap |
| Breach of family or tenant data | Trust and GDPR exposure | Section 12, minimal tenant data, no stored files except contracts |
| Supabase Free pauses or loses data | Outage or data loss | Daily jobs keep it active; nightly dump; Supabase Pro before the beta |
| Price data cost or limits | Stale valuations | Pick the provider after the XTB sample; cache daily prices |
| AI extraction reads an invoice wrong | Wrong amount or due date, missed payment | Review queue and totals check (BILL-07); new billers flagged; source email one click away |

### 16.2 Decision log

| Date | Decision |
|---|---|
| 29 Nov 2026 | Invoices and bills arrive from email through self- hosted n8n (Hostinger) with AI extraction, in the alpha from the start; invoices are obligations, only payments count in P&L; header data plus optional usage, no line items; no invoice PDFs stored, only a link to the source email |
| 29 Nov 2026 | Category and cost type are separate fields. Cost types are Fixed, Regular and One-off, defaulted per category and changeable per transaction |
| 29 Nov 2026 | Due this month (BUD-13) is an Alpha Must, built on owner-defined recurring payments (BUD-10); auto- detection (BUD-14) in the beta |
| 29 Nov 2026 | Watchlist (INV-10) scope and price source defined later |
| 29 Nov 2026 | Backups: nightly database dump in the alpha, Supabase Pro before the beta |
| 29 Nov 2026 | Rentals Addendum replaces PRD 5.3; requirement IDs RNT-01 to RNT-21 follow the addendum |
| 29 Nov 2026 | Deposits stay out of P&L except the retained part; shown in the deposit block |
| 29 Nov 2026 | Personal P&L includes rental income and costs; spending headline and budgets exclude rental costs |
| 29 Nov 2026 | Contract PDFs are the only stored files: private bucket, per-user access, deleted with the account |
| 29 Nov 2026 | Musts split into Alpha and Beta tiers |
| 29 Nov 2026 | Rentals: costs on the location; Water settlement category; recharge flag per category; no property value, rent change inside an agreement or income tax estimate in the MVP; cash view default |
| 29 Nov 2026 | Recurring payments move to Must |
| 29 Nov 2026 | Investment income off the home P&L by default; one period switcher everywhere including calendar year |
| 29 Nov 2026 | Claude web search tool as the advisor's news source, Must in the MVP |
| 29 Nov 2026 | Advice only for the owner, changed or blocked before any distribution; alpha is web plus advisor, iPhone app in the beta; FX from NBP Table A; investment values within 0.5% of the XTB statement |
| 19 Nov 2026 | Name KOFI; three areas; CSV only; XTB single broker; FIFO; PLN base with EUR and USD; iPhone only; separate finances; Next.js, Expo, Supabase EU; personal Claude account; Wed/Fri advisor reviews; Elliott wave in scope; FX dashboard is a separate product |

### 16.3 Open items

- Bank and card sample CSVs, with closing balances and row counts
- 12 months of bank history for the first import
- One month of totals from the current spreadsheet
- XTB sample exports and a statement; then choose the market price provider
- Watchlist scope and price source (INV-10)
- Elliott wave rules and one example of a good output per sub-agent
- Advisor search cap per run (ADV-15)
- Savings-tagged accounts and advisor goals: set in the app at first use
- Confirm the Hostinger server for n8n is in an EU data centre (NFR-13)
- Name the AI model n8n uses for invoice extraction and its data terms (NFR-13)
- List the billers and the mailbox n8n reads; one sample invoice per bill type for fixtures
