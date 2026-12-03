# Nook Travel

A sharp, AI-native operating system for travel agencies, built on [Nook](../nook). It covers trips and itineraries, travelers, suppliers, client and supplier payments, a calendar, tasks, docs and automations. Claude works throughout as a copilot.

No build step, no server: open `index.html` in a browser. Data stays in your browser's local storage until you export it.

## What it does

**The Desk** opens with a morning brief and four numbers: booked this year, gross profit, travelers on the road, and what clients owe. Below them:
- **Needs you**: every urgent thing across the agency, ranked by urgency and value (overdue balances, inquiries waiting, supplier holds about to expire, passport problems, supplier payments, birthdays).
- **On the road**: who is traveling right now, which day of the trip they're on, and today's bookings.
- **Departing soon**: each departure with a readiness score.

**Paste an inquiry** (or press `I`) to turn an email, web form or DM into a traveler, a trip and a "reply within 24 hours" task.
- With Claude connected, it reads the dates, party size, budget and interests, and drafts your first reply.
- Offline, a rule-based reader does the same parsing.
- Either way, it suggests a travel designer by specialty and current workload.

**Trips board**: Inquiry → Proposal → Booked → Paid & ready → Traveling → Home, with drag and drop. Each card shows a health score: reply speed while open, readiness once booked.

**Trip room**:
- **Itinerary**: day-by-day flights, stays, transfers and experiences, with supplier, net cost, client price, hold expiry and confirmation reference.
  - Flags nights with no stay booked.
  - **Draft with AI** writes a whole itinerary from the brief, the travelers' preferences and your own suppliers. You review it before anything is added. Offline it builds a skeleton instead.
- **Money**:
  - Net, sell and profit per item, with "apply markup to all" and a planning fee.
  - Client payment schedule: deposit % on booking, balance N days before departure.
  - Supplier payables with pay-by dates.
  - Recording a payment moves the trip to Booked, and to Paid & ready once it is paid in full.
- **Readiness**: passports valid 6 months past return, visas per traveler, every booking confirmed, no holds expiring, client and suppliers paid, insurance, final documents, pre-trip call.
- **Proposal**: a client-facing page with no supplier names or net costs. AI can write the intro. Save it as a standalone HTML file to send.
- **Activity**: log calls and emails. "Summarize & act with AI" turns pasted notes into a log entry plus tasks.
- Duplicate a trip to reuse its itinerary on new dates.

**Travelers**: profiles with passport expiry (only the last 4 digits of the number are stored), nationality, interests, dietary needs, loyalty programs, lifetime value and trip history. Filters include VIP, leads, passport issues and birthdays soon.

**Suppliers**: commission %, rating, upcoming bookings, open holds, what you owe and when, and margin earned this year.

**Calendar**: a month view with trips laid out as bars and colored by stage. Dots mark client payments due, supplier payments, hold expiries and birthdays.

**Finance**:
- 12-week cash forecast (in from clients vs. out to suppliers).
- Who owes you, with AI-drafted reminders.
- What you owe suppliers.
- Payments exported as CSV.

**Reports**:
- Win rate, booking lead time, average trip value and repeat-client rate.
- Bookings by month and departures ahead.
- Profit by destination, by designer and by lead source.
- An AI read of your lost trips.

**Automations** run once a day:
- Move trips to Traveling and Home on their dates.
- Flag inquiries that have been waiting.
- Warn before holds expire.
- Remind about balances.
- Check passports.
- Send-documents task 14 days out.
- Welcome-home call and review request.
- Birthday notes.

**Copilot** (`⌘J`): reads the whole agency and can act through 13 tools: search, read records, create trips and travelers, add itinerary items, update items, record payments, set visa status, create and complete tasks, log activity, and write docs. "Ask me before the copilot changes anything" is on by default. Without Claude, a built-in assistant answers the common questions.

## Running it

- **In a browser:** open `index.html`. To turn on the copilot, add an Anthropic API key in **Settings**. The key is stored only in your browser and sent only to `api.anthropic.com`. Calls use the official SDK (`@anthropic-ai/sdk`, loaded from jsDelivr).
- **As a claude.ai artifact:** `node tools/build-artifact.js` bundles everything into `dist/nook-travel.html`. Inside an artifact, the copilot runs on the viewer's own Claude account (`sample` capability), each person's agency is saved in their private artifact database (`db` + `user`), and file exports go through `downloads`.

## Files

```
index.html               shell + script order
css/nook.css             design tokens: Ledger palette, light + dark
css/ledger.css           fintech component finish (dark nav rail, hairlines, tabular figures)
css/travel.css           travel components
js/store.js              data, demo agency, undo, automations engine
js/insights.js           money, schedules, readiness, passports, next actions, reports
js/ai.js                 copilot: tools, both backends, offline assistant
js/views/*.js            desk, trips, travelers (+ intake), suppliers (+ calendar), tasks, finance (+ reports), more
js/app.js                router, sidebar, palette, shortcuts
js/sync.js               artifact-only: private per-user save
tools/build-artifact.js  single-file bundle
```

Entry requirements change often. The app and the copilot remind you to confirm visas and passport rules on official government sites.
