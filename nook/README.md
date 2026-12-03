# Nook — the cozy, AI-native company OS

Nook is an all-in-one operating system for small companies: **CRM, pipeline, projects, tasks, finance, team, docs and automations**, with an AI copilot that can read the whole workspace and act on it. It is designed to feel like a warm, well-lit room rather than an enterprise console.

It runs as a static web app. There is no build step, no server and no account to create: open `index.html` or host the folder anywhere (GitHub Pages, Netlify, S3).

```bash
cd nook && python3 -m http.server 8080
```

Then open http://localhost:8080. Demo data loads on first run. **Settings → Start with an empty workspace** gives you a clean slate.

| Morning | Evening |
|---|---|
| ![Home](screenshots/home.jpg) | ![Evening theme](screenshots/evening.jpg) |
| ![Pipeline](screenshots/pipeline.jpg) | ![Copilot acting with approval](screenshots/copilot.jpg) |

---

## What's inside

| Area | What it does |
|---|---|
| **Home** | Time-aware greeting, a written brief, KPI tiles, ranked *next best actions*, a weighted forecast, pipeline by stage, your tasks, cash collected, and recent activity. |
| **Pipeline** | Drag-and-drop board. Every deal gets a **health score (0–100) with plain-language reasons** (quiet days, time stuck in stage, close date passed, next step planned). Filter by owner. Dropping a deal on *Won* fires automations and confetti. |
| **Deal room** | Stage stepper, health ring, timeline, a touchpoint logger, next steps, people, and *Summarize & log with AI* for pasted call notes. |
| **People & Companies** | Searchable tables, profiles, quick logging, account summaries with lifetime revenue and outstanding invoices, CSV import and export. |
| **Tasks & Projects** | List view grouped into *Overdue / Today / This week / Later*, a board view, natural-language quick add (`Send proposal to Priya friday !high @maya`), and project progress. |
| **Finance** | Invoices (draft → sent → paid, auto-overdue), expenses by category, cash collected per month, and monthly margin. |
| **Team** | Workload bars from open tasks against capacity, late work, pipeline per person, and AI 1:1 prep. |
| **Docs** | A markdown wiki with headings, lists, checklists and tables. The copilot can read and write docs. |
| **Automations** | When/then rules: *deal won → onboarding project + kickoff task + 50% deposit invoice*, *deal quiet for 14 days → nudge*, *invoice overdue → notify*. Runs are logged to the Inbox. |
| **Inbox** | Automation notifications plus everything that needs you. |
| **Copilot** (`⌘J`) | Chat with Claude. It sees a snapshot of the workspace and has tools to search, read records, create tasks, contacts, deals, invoices and docs, move deals and log activity. **Each change shows an Allow / Skip card first** (you can turn this off in Settings). |
| **Command palette** (`⌘K` or `/`) | Jump anywhere, search every record, create anything, or send the query to the copilot. |
| **Focus mode** | A full-screen 25-minute timer showing your top three actions. |
| **Lamp** | Morning (light) and Evening (dark) themes, a cozy or compact density, and an *undo for everything* (`⌘Z`). |

### The AI copilot

* **Offline mode (no key).** A local assistant built on the same scoring engine answers *"what should I focus on?"*, *"which deals are at risk?"* and *"show the forecast"*, adds tasks from plain English, finds records, and drafts simple follow-ups.
* **Claude mode.** Add an Anthropic API key in **Settings → AI copilot**. Nook loads the official `@anthropic-ai/sdk` in the browser and runs a tool-use loop on `claude-opus-5-5` by default; Sonnet 5.5 and Haiku 5.5 are selectable. It uses server-side refusal fallbacks (`fallbacks: "default"`), streams replies, validates every tool input before running it, and rolls back cleanly on errors.
* **Your key** is stored only in this browser's `localStorage`. It is sent only to `api.anthropic.com` and is stripped from exports. Because the key lives in the browser, Nook is meant for **personal or trusted-team use**. For a shared deployment, put a small proxy in front of the API so the key stays server-side (see *Roadmap*).

---

## Research: what the best systems do, and where they fall short

Nook was designed after surveying the leading open-source and commercial systems (December 2026):

| System | Strength | Gap we designed around |
|---|---|---|
| **Odoo** (~43k★, LGPL/enterprise) | Huge breadth: CRM, ERP, accounting, inventory | Heavy; advanced features sit behind paid editions; AI is bolted on |
| **ERPNext / Frappe** (GPL-3) | Fully open ERP, CRM flows into quotes and accounting | ERP-first UX; the CRM is secondary |
| **Twenty** (BSL 1.1) | Modern, Notion-like CRM for technical teams | Source-available rather than open source; CRM only, no projects or finance |
| **Krayin** (MIT, ~20k★) | Low-code, enterprise-ready CRM | Laravel stack; dated UI; minimal AI |
| **Huly** (EPL) | All-in-one: projects, chat and CRM | Built as a Linear/Slack replacement; light on sales intelligence |
| **NocoBase** (AGPL) | No-code platform with "AI employees" | A toolkit you assemble rather than a finished OS |
| **Attio** | AI-native data model; the top pick for AI CRMs | Paid per seat; CRM only |
| **HubSpot (Breeze)** | Unified marketing and sales, agents | Expensive upsell; outcome-priced AI |
| **monday CRM / Work OS** | Visual work management combined with CRM | AI as "blocks"; generic |

What users say AI CRMs get wrong, and Nook's response:

1. **Generic AI emails** → Drafts are grounded in the deal's notes, its health reasons and the last conversation, and the system prompt tells the model to avoid templates.
2. **AI that just automates instead of prioritising** (only 11% of users said AI helps them focus on high-value customers) → The ranked *next best actions* weigh value against urgency, and every health score explains itself.
3. **Unsafe write access** → An Allow/Skip card appears before every AI change, and global undo covers everything.
4. **Bad data in, bad AI out** → Quick logging everywhere keeps "last contacted" fresh, which feeds the health scores.
5. **Sprawl across tools** → CRM, projects, finance, docs and automations live in one place and share one data model, so automations can cross boundaries (a won deal creates a project and an invoice).

Sources: [marmelab: Best open-source CRM 2026](https://marmelab.com/blog/2026/01/09/open-source-crm-benchmark-2026.html) · [NocoBase: most-starred open-source ERP/CRM](https://nocobase.com/en/blog/top-10-most-starred-open-source-erp-and-crm-on-github) · [NocoBase vs Twenty vs Krayin](https://www.nocobase.com/en/blog/best-ai-crm-open-source-nocobase-twenty-krayin) · [openalternative: Frappe CRM vs Krayin](https://openalternative.co/compare/frappe-crm/vs/krayin) · [Attio: best AI CRMs](https://attio.com/f/best-ai-crm) · [WeTheFlywheel: AI-native CRMs 2026](https://wetheflywheel.com/en/guides/best-ai-native-crm-2026) · [SoftwareReviews: CRM users want more from AI](https://www.softwarereviews.com/vendor-technology-notes/crm-users-are-not-happy-with-what-ai-provides-they-want-more-out-of-it) · [DEV: CRM AI features that earn their keep](https://dev.to/forgeflows/crm-ai-features-which-ones-actually-earn-their-keep-42d0) · [Nutshell: CRM AI pricing compared](https://nutshell.com/blog/crm-ai-pricing-comparison)

---

## Design

* **Palette:** oat paper, terracotta accent, sage, sky, plum and honey. A separate Evening palette was tuned for dark rooms rather than generated by inverting the light one.
* **Type:** *Fraunces* (soft, slightly wonky serif) for headings and numbers, with *Figtree* for the interface.
* **Atmosphere:** a soft lamp glow, a subtle paper grain, steam rising from the mug, dashed dividers that read like notebook lines, a breathing copilot orb, and gentle motion that respects `prefers-reduced-motion`.
* **Charts:** thin rounded bars, a recessive grid, and hover tooltips. They redraw at their real pixel width so labels stay crisp. Pipeline stages use a single-hue ramp because stages are ordered.
* **Responsive:** sidebar → drawer under 860px, the copilot becomes a sheet, and KPI tiles reflow into two columns.

## Architecture

```
nook/
  index.html          app shell
  css/nook.css        design tokens (light + dark), components, responsive rules
  js/store.js         data model, localStorage persistence, undo, automations engine
  js/insights.js      deal health, next best actions, forecast, KPIs, brief
  js/ai.js            Claude tool-use loop + offline assistant + copilot panel
  js/charts.js        SVG bar charts, sparklines, rings
  js/ui.js            formatting, icons, modals, toasts, safe markdown
  js/app.js           router, sidebar, command palette, focus mode, shortcuts
  js/views/*.js       home, pipeline, people/companies, tasks/projects, finance/team, docs/inbox/automations/settings
```

Plain JavaScript with no framework and no build step. Every view is a function of the store, and any change re-renders. All user and AI text is HTML-escaped before rendering.

## Roadmap ideas

* Sync backend (Supabase or Postgres) with multi-user auth, and a server-side proxy for the AI key.
* Email/calendar connectors: auto-log meetings and threads, then refresh health scores.
* Scheduled AI briefs delivered by email or Slack every morning.
* Quotes → contracts → e-signature; recurring invoices and Stripe payments.
* Custom fields and objects (an Attio-style data model).
