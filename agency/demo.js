/* Venture Lab demo venture: a scripted sample run shown before live agents are available.
   Every figure here is an illustrative estimate, and no customer evidence is claimed. */
window.LAB_DEMO=(()=>{
const docs={
problem:`### Job statement
When my 7 pm class has six no-shows and a waitlist I can't reach in time, I want empty spots to refill themselves and members to pay upfront, so I can teach instead of texting all day.
### The struggling moment
- Weekday evenings and Saturday mornings, when demand peaks
- An owner spends an estimated 8 to 12 hours a week on WhatsApp bookings and reminders
- Each no-show is a lost class fee: about 80 to 120 MAD (estimate)
### Who feels it most
Owner-instructors of yoga, pilates and boxing studios with 1 to 3 rooms in Maarif, Gauthier and Anfa, booking by Instagram DM today.
### Workarounds and their cost
1. WhatsApp groups: free, but chaotic and nobody pays ahead
2. Spreadsheets: break on the first cancellation
3. Global booking tools: card-first, English-first, priced in euros
### Forces of progress
- **Push:** empty spots, cash at the door
- **Pull:** classes that fill themselves
- **Anxiety:** "my members only use WhatsApp"
- **Habit:** the owner's phone is the system
### Riskiest assumptions, ranked
1. Owners will pay monthly. *Test:* ask 10 owners for a 3-month prepaid pilot.
2. Members will book on a web page. *Test:* one studio, one week, link in bio.
3. No-shows cost more than our price. *Test:* count last month's no-shows with 5 owners.
4. Local card payment works for members. *Test:* sandbox checkout with 20 members.
5. We can onboard in under an hour. *Test:* time three setups.`,
market:`### Category and alternatives
Studio booking software. Alternatives: global booking platforms (card-first, priced in euros), generic appointment tools, WhatsApp plus a notebook, and doing nothing.
### Market size (estimates)
- **Top-down:** about 1,800 boutique studios in Morocco's 6 largest cities × 12 months × 450 MAD ≈ 9.7M MAD a year
- **Bottom-up:** Casablanca first, about 160 studios; 40% adoption × 490 MAD × 12 ≈ 376k MAD a year
- North Africa and francophone West Africa extend the same playbook (estimate ×6)
### Why now
1. Card and wallet payments are now normal for urban 25 to 40 year olds
2. Boutique fitness keeps growing in Casablanca and Rabat
3. The WhatsApp Business API makes automated reminders affordable
### ERRC grid
| Eliminate | Reduce | Raise | Create |
|---|---|---|---|
| App installs for members | Setup time | WhatsApp-native reminders | Auto-filling waitlists |
| Euro pricing | Feature bloat | Local payment options | Founding-studio wall |
### Strategy kernel
- **Diagnosis:** studios lose revenue to no-shows because booking lives in chat.
- **Guiding policy:** win one city's boutique studios with the simplest WhatsApp-native booking desk.
- **Actions:** done-for-you setup, founding pricing, member-side referral on every booking page.`,
goalmath:`### Goal math (estimates)
| Item | Value |
|---|---|
| Goal | $15k monthly revenue in 12 months |
| Blended price | 520 MAD (about $52) a month |
| Studios needed | about 290 |
| New studios a month | about 25, net of churn |
### Unit economics sketch
- Gross margin: about 85% after payment fees and messaging costs
- CAC by channel: field sales about 900 MAD, referral about 250 MAD, Instagram ads about 1,400 MAD
- Payback: about 2 months blended
- LTV at 3% monthly churn: about 14,700 MAD; LTV:CAC near 16:1 (optimistic until churn is measured)
### Capital plan
Bootstrap to 40 studios on founder sales, then raise a small pre-seed (about $250k) to open Rabat and Marrakech.
### Kill numbers
1. Monthly churn above 8%
2. Fewer than 3 in 10 demos converting to a paid pilot
3. Setup taking more than 3 hours per studio`,
interviews:`### Recruiting plan: 10 conversations in 7 days
- Visit 15 studios at off-peak hours, 10:30 to 12:00
- Instagram DM in French: "Bonjour, je fais une étude sur la gestion des réservations dans les studios de Casablanca. 15 minutes cette semaine ? Je vous offre un café."
- Ask each owner for one introduction
### Mom Test script
1. Walk me through how a member books a class today.
2. When did a class last have empty spots? What happened?
3. How many no-shows did you have last week?
4. What have you tried to fix it? What did that cost?
5. Who handles bookings? How many hours a week?
6. How do members pay today?
7. What would you stop doing if this were solved?
8. Who else should I talk to?
### Listen for
- Specific numbers and recent stories, not "it would be nice"
- Money or time already spent on fixes
### Commitment asks
Pilot on their real schedule next week; an introduction; a 3-month prepaid founding plan.
### Snapshot template
Studio · rooms · weekly classes · no-shows a week · current tool · hours on bookings · quote · commitment given`,
icp:`### Beachhead candidates (scores 1 to 5)
| Segment | Pain | Pay | Reach | Word of mouth |
|---|---|---|---|---|
| Boutique yoga and pilates | 5 | 4 | 5 | 5 |
| Boxing and HIIT gyms | 4 | 3 | 4 | 4 |
| Dance schools | 3 | 2 | 3 | 4 |
### Chosen beachhead
Boutique yoga and pilates studios in Casablanca: tight-knit owners and instructors who teach across studios, so one win spreads to the next.
### Ideal customer profile
- 1 to 3 rooms, 20 to 60 classes a week, 80 to 400 active members
- Trigger events: a new room, a second instructor, a bad no-show month
- Budget owner: the founder-instructor
- Current spend: 0 to 300 MAD a month on tools, plus hours of their own time
### Personas
- **Salma, owner-instructor:** teaches 14 classes a week and answers DMs at midnight. Wants full classes without the phone. Hangs out in instructor WhatsApp groups and local wellness events.
- **Yassine, studio manager:** runs two locations and fights spreadsheet chaos. Reads Instagram business accounts and attends fitness trade days.`,
position:`### Competitive alternatives
WhatsApp and a notebook; global booking platforms; generic appointment apps.
### Unique attributes
- Reminders and waitlist alerts arrive on WhatsApp, where members already are
- Local payment options and dirham pricing
- Done-for-you setup from a photo of the schedule
### Value themes
1. **Full classes:** the waitlist fills cancelled spots automatically
2. **Paid upfront:** packs and memberships paid before class
3. **Live today:** no training, no member app
### Best-fit customers
Yoga and pilates studios with 20 or more weekly classes and recurring no-shows.
### Market category
Subcategory: *the WhatsApp-native booking desk for boutique studios*. Against global platforms we win on local fit; against WhatsApp we win on automation.
### Positioning statement
For boutique studio owners who lose classes to no-shows and chat chaos, FitLoop is the WhatsApp-native booking desk that fills spots automatically and gets members paying upfront. Unlike global booking platforms, it is set up for you in an afternoon and priced in dirhams.
### Elevator pitch
"You teach, FitLoop books. Members book and pay from a link, get reminders on WhatsApp, and when someone cancels the next person on the waitlist is in. We set it up for you today."`,
offer:`### Value equation
- **Dream outcome:** every class full, every spot paid
- **Likelihood:** your own schedule, live before you pay
- **Time delay:** live the same day
- **Effort:** we import the schedule from a photo
### Core offer
FitLoop Studio: booking page, payments, WhatsApp reminders, auto-filling waitlist.
### Bonuses
1. **Done-for-you setup** (worth 1,500 MAD): kills "I don't have time"
2. **No-show audit** of last month (worth 800 MAD): proves the loss
3. **Instagram booking button kit** (worth 400 MAD): kills "my members won't find it"
4. **Founding-studio wall** listing: social proof for the owner
### Guarantee
If FitLoop does not recover its monthly fee in no-shows within 60 days, the next 3 months are free.
### Scarcity
Founding pricing is for the first 30 studios only, and the counter is public.
### Name
"FitLoop Founding Studio"
### Pricing (estimates to validate)
| Plan | Price a month | For |
|---|---|---|
| Starter | 390 MAD | Up to 100 members |
| Studio | 690 MAD | Unlimited members, waitlists, packs |
| Founding | 490 MAD for life | First 30 studios, Studio plan |`,
brand:`### BrandScript
- **Character:** a studio owner who wants to teach, not text
- **Problem:** external, empty spots; internal, "I'm a teacher stuck being a receptionist"; philosophical, a full class shouldn't depend on chasing people
- **Guide:** we know the 9 pm DM grind, and we built the fix with local studios
- **Plan:** 1. Send us your schedule. 2. Share your booking link. 3. Watch classes fill.
- **Calls to action:** direct, "Start your free 14 days"; transitional, "Get a free no-show audit"
- **Failure:** another month of empty mats and midnight messages
- **Success:** full classes, money in before class, evenings back
### One-liner
Studio owners lose classes to no-shows and chat chaos. FitLoop fills spots automatically and gets members paying upfront, so you can teach.
### Headlines
1. **Full classes. Zero chasing.** Bookings, payments and WhatsApp reminders in one link.
2. **You teach. FitLoop books.** Live in an afternoon, priced in dirhams.
3. **Your waitlist just became a revenue line.** Cancelled spots refill themselves.
### SUCCESs check
"Full classes. Zero chasing." is simple, concrete and unexpected; it needs credibility, so pair it with the no-show audit.
### Name check
Keep FitLoop. It is short, says fitness and repeat visits, and reads in French and English.
### Voice
Do warm, direct, studio-floor language. Don't use tech jargon. Do use dirham amounts. Don't promise growth we can't prove.`,
prd:`### Outcome
Owners see fewer empty spots in week one; FitLoop reaches 10 paying studios in 60 days.
### Core job flow
1. Owner sends a photo of the schedule; we load it
2. Owner shares the booking link in the Instagram bio
3. Member picks a class and books in two taps
4. Member pays with a card or uses a pack
5. Reminder goes out on WhatsApp 2 hours before class
6. A cancellation auto-promotes the first person on the waitlist
### Scope (6-week appetite)
- **Now:** schedule, booking page, packs, waitlist, reminders, owner dashboard
- **Later:** member app, instructor payroll, multi-currency
### Big risks
- **Value:** do no-shows really drop? Measure the before and after with 3 pilots.
- **Usability:** members booking without an app. Test with 20 members.
- **Feasibility:** WhatsApp template approval. Apply in week 1.
- **Viability:** payment fees eat margin. Model it with real fee tables.
### Success metrics
No-show rate down 30%; at least 70% of bookings made through the link; setup under 60 minutes.
### First shippable web version
Landing page, class timetable with capacity, booking with waitlist, cancel and promote, pricing and signup.`,
design:`### Principles
1. Calm like a studio, fast like a booking desk
2. One action per screen
3. Numbers you can trust: spots, prices, times always visible
### Type
System sans stack. Sizes: 44 / 22 / 16 / 13 px; titles 800 weight.
### Colour
- Ink #10231f: text
- Sage #2f7d6d: dominant brand
- Clay #e86a4a: accent for calls to action
- Sand #f6f1ea: background
- Mist #e3ece9: cards
- Amber #f2b33d: waitlist states
### Spacing and shape
Scale 4 / 8 / 12 / 16 / 24 / 40; radius 14; one soft shadow, 0 8px 24px at 8% opacity.
### Key screens
1. **Hero:** headline, subhead, two buttons, phone-shaped timetable preview
2. **Timetable:** day tabs, class cards with spots left, Book or Join waitlist
3. **Pricing:** three plans, Founding highlighted, guarantee strip
### Signature idea
The "loop" ring: a circular spots meter on every class card that closes when the class is full.`,
smoke:`### Hypothesis
At least 8% of studio owners who land on the page book a free no-show audit.
### Landing outline
Hero "Full classes. Zero chasing." · the no-show calculator · how it works in 3 steps · founding offer · audit booking form.
### Ad angles
1. **Loss:** "6 no-shows this week? That's about 600 MAD gone."
2. **Time:** "Stop answering booking DMs at midnight."
3. **Proof:** "See your studio's no-show cost in 2 minutes."
### Targeting
Instagram and Facebook: Casablanca, interests yoga, pilates and studio ownership, plus business-account followers of local wellness pages.
### Budget (estimates)
3,000 MAD over 10 days; about 400 landing visits; enough to read an 8% rate with a wide margin.
### Decision rule
- 8% or more: proceed and scale the audit funnel
- 4 to 8%: rewrite the hooks and retest
- Under 4%: rethink the promise
### Lead magnet
"No-show cost scorecard": 6 questions, instant result in dirhams, booking link for the audit.`,
outbound:`### List recipe: 50 studios
- Google Maps: "studio yoga Casablanca", "pilates Maarif", "reformer Anfa"
- Instagram hashtags: #yogacasablanca, #pilatescasablanca
- Keep studios with 20 or more weekly classes and booking by DM
### 4-touch sequence
1. **Day 1, Instagram DM:** "Bonjour Salma, combien de places restent vides à cause des absences chaque semaine ? On a construit un outil qui remplit la liste d'attente automatiquement. Je peux vous montrer sur votre propre planning ?"
2. **Day 3, visit:** drop by between classes with the one-page no-show audit
3. **Day 5, WhatsApp:** a 40-second video of their own schedule loaded in FitLoop
4. **Day 8, call:** "Shall I reserve one of the 30 founding spots for you?"
### Pre-sale ask
3-month prepaid founding plan (1,470 MAD), refundable if not live within a week.
### Daily targets
15 DMs, 3 visits, 2 demos.
### Change course if
Reply rate stays under 15% after 40 contacts, or fewer than 2 of 10 demos prepay.`,
experiments:`### Stage and one metric
Lean Analytics stage: **Empathy**. One Metric That Matters: *prepaid pilots signed*. Line in the sand: **5 prepaid pilots by day 21**.
### Experiment board
| Hypothesis | Test | Metric | Threshold | Deadline | Owner |
|---|---|---|---|---|---|
| Owners feel no-show pain | 10 interviews | Owners quoting a number | 7 of 10 | Day 7 | Juno |
| Owners will prepay | Founding pre-sale | Prepaid pilots | 5 | Day 21 | Nadia |
| Members book via link | One-studio pilot | Bookings via link | 70% | Day 28 | Finn |
| Audit pulls leads | Smoke test | Audit bookings | 8% | Day 10 | Iris |
### What the evidence proves
The evidence ledger is empty. Nothing is proven yet: every number in this data room is an estimate until interviews and pre-sales are logged.
### Pivot or persevere
Persevere if at least 5 prepaid pilots by day 21. Pivot the segment to boxing gyms if fewer than 2.`,
arch:`### Stack
- Next.js web app and booking pages, server-rendered for speed on 4G
- Postgres (managed) for studios, classes and bookings
- WhatsApp Business API through an approved provider for reminders
- Local card gateway for payments; packs stored as credits
### Components
Booking page → bookings API → Postgres; scheduler → WhatsApp reminders; payment webhook → credits ledger.
### Data model
- Studio: id, name, slug, timezone, plan
- Class: id, studio_id, title, instructor, starts_at, capacity
- Booking: id, class_id, member_id, status (booked, waitlisted, cancelled, attended)
- Member: id, studio_id, name, phone, credits
- Payment: id, member_id, amount_mad, provider_ref
### Build versus buy
Buy payments, messaging and auth; build booking, waitlist logic and the owner dashboard.
### Security and privacy
Moroccan personal-data rules: consent at booking, phone numbers encrypted at rest, data export on request.
### Milestones
1. **Weeks 1 to 2:** real bookings for one studio (about 60 hours)
2. **Weeks 3 to 4:** payments and packs (about 50 hours)
3. **Weeks 5 to 6:** WhatsApp reminders and the owner dashboard (about 50 hours)
### Production readiness
Timeouts on every external call, idempotent payment webhooks, uptime and error alerts, nightly backups with a restore drill.`,
qa:`### Scores
- **Usability: 7/10.** Booking is two taps, but the waitlist state needs clearer copy.
- **Visual design: 8/10.** Calm palette, strong hierarchy; the pricing cards need more contrast.
- **Copy clarity: 8/10.** The headline lands; the FAQ answers are a little long.
- **Insanely simple: 7/10.** The timetable is clean; hide the secondary links on mobile.
### Broken or missing flows
- No confirmation when a waitlisted member is promoted
- The signup form gives no hint about the founding counter
### Bugs and accessibility
- Day tabs lack a selected state for screen readers
- The accent button text contrast is borderline on clay
- At 360px the class cards squeeze the spots meter
### Fix list
1. Add aria-selected to the day tabs
2. Announce promotions: "Spot freed: Leila is in"
3. Darken the clay button colour for AA contrast
4. Stack the class card meta under the title below 420px
5. Show "12 of 30 founding spots left" near the signup form
6. Shorten FAQ answers to two lines
7. Add the guarantee strip under the pricing
8. Make the whole class card the tap target`,
ads:`### Channels
1. **Instagram Reels and Stories:** owners live here; target Casablanca studio owners and instructors
2. **WhatsApp status and groups via instructors:** warm reach through ambassadors
### Hooks
1. "Six no-shows. 600 dirhams. Every week."
2. "I used to answer booking DMs at midnight."
3. "Watch this waitlist fill a cancelled spot by itself."
4. "Your studio's booking link, live in an afternoon."
5. "What a full 7 pm class feels like."
6. "Members pay before class. Finally."
### Video scripts (UGC style)
1. **The midnight DM (25 s):** 0-3 s owner in bed, phone buzzing · 3-10 s "Can I still book 7 pm?" × 5 · 10-18 s same owner shares a FitLoop link, classes fill · 18-25 s "Full classes. Zero chasing." CTA: free no-show audit.
2. **The waitlist (20 s):** 0-3 s cancellation notification · 3-12 s the next member gets a WhatsApp, taps, booked · 12-20 s owner: "I didn't do anything." CTA.
3. **The numbers (30 s):** owner reads her audit: "34 no-shows last month." Shows the scorecard. CTA: "Get yours free."
### Static ads
- "Your waitlist is a revenue line." / Book a free no-show audit / Get the audit
- "Teach. Don't text." / FitLoop books, reminds and collects / Start free
- "30 founding studios. 12 spots left." / Founder pricing for life / Claim a spot
### Budget and testing (estimate)
6,000 MAD for 30 days: 70% Reels, 30% Stories. Test 3 hooks × 2 creatives; kill anything above 120 MAD per audit after 1,500 MAD spent; scale winners by 20% every 3 days.`,
content:`### STEPPS check
- **Social currency:** the founding-studio wall (strong)
- **Triggers:** every 7 pm class and every cancellation (strong)
- **Emotion:** relief from the midnight DMs (strong)
- **Public:** "Book with FitLoop" on every studio's bio (medium)
- **Practical value:** the free no-show calculator (strong)
- **Stories:** Salma's first full Monday (to collect)
### Launch-day post
"For three years, Salma ran her studio from her phone. Tonight her 7 pm class is full, paid, and she didn't send a single message. FitLoop opens to 30 founding studios in Casablanca today. Full classes. Zero chasing."
### 14-day calendar
| Day | Channel | Angle | Hook |
|---|---|---|---|
| 1 | Instagram | Launch | "30 founding studios" |
| 2 | WhatsApp groups | Calculator | "What do no-shows cost you?" |
| 4 | Reels | Waitlist demo | "Watch this spot refill" |
| 6 | LinkedIn | Founder story | "Why we built FitLoop" |
| 8 | Instagram | Founding wall | "Meet our first studios" |
| 11 | Reels | Owner interview | "Teach, don't text" |
| 14 | Email | Recap | "12 spots left" |
### Community posts
1. Casablanca yoga instructors' WhatsApp group: a free no-show audit for the first 10 studios
2. Local wellness Facebook group: a "how we cut no-shows" checklist, no pitch
### Shareable asset
The "Studio no-show index": a monthly ranking of the best-attended class times in Casablanca, built from anonymised data with studio consent.`,
sales:`### Discovery call
1. "How are bookings handled today, from DM to class?"
2. "What happened the last time a class had empty spots?"
3. "How many hours a week go to bookings?"
4. "What have you tried before?"
5. "What would full classes change for you this month?"
### Demo flow
1. Show their own schedule, already loaded
2. Book a class on their phone as a member
3. Cancel it and watch the waitlist promote
4. Show the WhatsApp reminder
5. Show the payment landing in the dashboard
6. Show the founding counter and the guarantee
### Objections
1. **"My members only use WhatsApp."** "It sounds like WhatsApp is where they live. Reminders and waitlist alerts arrive right there."
2. **"Too expensive."** "It seems price matters. How many no-shows last week? One a week covers the plan."
3. **"I don't have time to set it up."** "We do it for you from a photo."
4. **"I'll think about it."** "What would make this a clear no?"
5. **"I use another platform."** "What do you wish it did differently?"
6. **"My members pay cash."** "Keep cash; packs simply add a paid-upfront option."
### Negotiation rules
Anchor on the Studio plan at 690 MAD; the founding price is the only discount; trade a longer prepay for a free month, never a lower monthly price.
### Close
Start the 14-day trial on their real schedule on the spot; follow up on day 10 with their own no-show numbers.`,
launch:`### First niche to saturate
Yoga and pilates studios in Maarif and Gauthier, about 45 studios within 2 km, sharing many freelance instructors.
### Launch sequence
- **Pre-launch, 2 weeks:** 10 interviews, 5 prepaid pilots, founding wall ready
- **Launch week:** Mon wall goes live · Tue instructor groups · Wed Reels · Thu studio visits · Fri first case study
- **Post-launch, 4 weeks:** weekly case study, referral credits on, Rabat waitlist opens
### Channels ranked (estimates)
1. Freelance instructor ambassadors
2. Member-side "Powered by FitLoop" links
3. Field visits in Maarif and Gauthier
4. Instagram Reels
5. Instructor WhatsApp groups
6. Local wellness events
7. Fitness equipment suppliers
8. Physiotherapy clinics with classes
9. Co-working wellness rooms
10. Studio-owner meetups
### Launch-day run of show
09:00 wall live · 11:00 instructor group posts · 13:00 Reel · 15:00 to 19:00 visits · 21:00 recap story.
### Milestones to 100 studios
Week 4: 15 · week 8: 35 · week 12: 55 · week 20: 100. Working signal: 30% or more of new studios arrive by referral.`,
retention:`### Activation moment
A studio is activated when 20 member bookings come through its link within the first 7 days.
### Onboarding sequence
- **First session:** schedule imported, link added to the Instagram bio, test booking made together
- **Day 1:** "Your first bookings are in. Here is how to share the link in your class WhatsApp group."
- **Day 3:** "3 cancellations were refilled from your waitlist this week."
- **Day 7:** "You saved an estimated 4 hours. Turn on packs to get paid before class."
- **Day 14:** "Your no-show rate went from X to Y. Lock in founding pricing."
### Habit loop
- **Trigger:** the morning WhatsApp summary of today's classes
- **Action:** a one-tap look at the dashboard
- **Variable reward:** spots refilled overnight, new members
- **Investment:** packs and memberships set up inside FitLoop
### Churn signals and saves
- Bookings via link drop 40% week on week: owner call within 48 hours
- No login for 10 days: send the weekly results report
- Payment failure: WhatsApp nudge plus a 7-day grace period
### Targets (estimates)
Month-3 logo retention 90% or more; monthly churn under 3%.`,
loops:`### Loop 1: member-side referral
Member books → sees "Powered by FitLoop: own a studio?" → instructor or owner clicks → new studio trial → more members see the link. Key rate: 1 studio lead per 400 bookings (estimate).
### Loop 2: instructor ambassadors
Freelance instructor teaches at 3 studios → recommends FitLoop → studio signs → instructor earns a free month per studio. Key rate: 0.4 new studios per ambassador a month (estimate).
### Loop 3: the no-show index
Studio data (anonymised, with consent) → monthly index → press and social shares → owners request an audit → new studios. Key rate: 25 audits per edition (estimate).
### Network effects
Weak but real: members who book at two FitLoop studios use one saved profile, which makes studios with FitLoop easier to try.
### Channel scaling order
1. Field sales plus ambassadors until 60 studios
2. Reels ads once CAC is under 1,000 MAD
3. Rabat and Marrakech city launches after 100 studios
4. Partnerships with equipment suppliers when ads plateau`,
northstar:`### North Star
**Weekly paid bookings through FitLoop.** It grows only when studios fill classes and members pay, which is the value we sell.
### Input metrics
1. Active studios
2. Bookings per studio per week
3. Share of bookings prepaid
4. Waitlist promotions per week
### Weekly scorecard
| Metric | Owner | Target | Red line |
|---|---|---|---|
| New studios | Nadia | 6 | 3 |
| Activated studios (7 days) | Kai | 80% | 60% |
| Bookings per studio | Zoe | 90 | 60 |
| Prepaid share | Omar | 55% | 35% |
| Monthly churn | Kai | under 3% | 5% |
| Audit bookings | Iris | 25 | 12 |
| CAC (MAD) | Zoe | 700 | 1,100 |
| Demo to paid | Theo | 40% | 25% |
| Setup time (min) | Ada | 45 | 90 |
| NPS (owners) | Pia | 50 | 30 |
### Monthly analyses
Cohort retention by signup month; booking funnel by studio; CAC by channel.
### Alerts
Any red line for two weeks running triggers a fix-it rock at the weekly meeting.`,
model:`### Key assumptions
Blended price 540 MAD; 85% gross margin; 3% monthly churn; CAC 800 MAD falling to 650; team of 3 growing to 8.
### 8-quarter model (estimates, thousands of MAD)
| Quarter | Studios | Revenue | Gross margin | S&M spend | Team | Net burn | Cash end |
|---|---|---|---|---|---|---|---|
| Q1 | 30 | 25 | 21 | 40 | 90 | -109 | 391 |
| Q2 | 110 | 110 | 94 | 60 | 120 | -86 | 305 |
| Q3 | 170 | 220 | 187 | 80 | 150 | -43 | 2,762 |
| Q4 | 280 | 360 | 306 | 100 | 210 | -4 | 2,758 |
| Q5 | 380 | 540 | 459 | 120 | 260 | 79 | 2,837 |
| Q6 | 480 | 700 | 595 | 140 | 300 | 155 | 2,992 |
| Q7 | 570 | 850 | 723 | 150 | 330 | 243 | 3,235 |
| Q8 | 650 | 990 | 842 | 160 | 360 | 322 | 3,557 |
Starting cash 500k MAD; a 2.5M MAD (about $250k) pre-seed closes in Q3.
### Scenarios: month the goal is reached ($15k monthly)
- **Bear:** month 19 (churn 5%, CAC 1,100)
- **Base:** month 12
- **Bull:** month 9 (ambassador loop at twice the rate)
### Funding plan
Pre-seed of about $250k from angels and a regional seed fund: 50% sales and city launches, 30% product, 20% runway buffer.
### Pitch narrative
1. Studios lose about 10% of revenue to no-shows. 2. FitLoop fills spots on WhatsApp. 3. Founding studios show it works (to be evidenced). 4. One city playbook, many cities. 5. Break-even in about 4 quarters.
### Valuation and dilution
Pre-money about $1.5M to $2M (estimate) for 11 to 14% dilution.`,
memo:`### Where we stand
Strong plan, zero evidence. The evidence ledger is empty, so the thesis, prices and model are estimates. The next 21 days decide whether this is a business.
### Strategy kernel
Diagnosis: studios lose revenue in chat. Policy: win one district with the simplest WhatsApp-native desk. Actions: done-for-you setup, founding offer, ambassador loop.
### 90-day rocks
1. 10 owner interviews logged (Juno)
2. 5 prepaid pilots signed (Nadia)
3. Product v2 live with 3 studios (Finn)
4. Activation measured on every pilot (Kai)
5. Pre-seed materials ready, sent only after 30 studios (Cyrus)
### Team to hire, in order
1. Founding sales lead (stream-aligned: studios)
2. Full-stack engineer (stream-aligned: booking)
3. Customer success lead (enabling: onboarding)
4. Platform engineer at 150 studios (platform: payments and messaging)
### Operating cadence
Weekly 90-minute meeting on the scorecard and rocks; monthly cohort review; quarterly planning day.
### Top risks
1. Owners won't prepay: test first, build second
2. WhatsApp template rejection: apply early, keep SMS as a fallback
3. Payment fees: negotiate volume tiers at 100 studios
4. A global player localises: move fast on community and ambassadors
5. Founder bandwidth: hire the sales lead at 40 studios
### Return paths
Break-even around Q4 and profitable from Q5 on the base case; or raise a seed at 300 studios; or a strategic sale to a regional payments or fitness group.
### Decisions this week
1. Approve the founding offer
2. Book 10 interviews
3. Choose the payment gateway
4. Decide bootstrap versus pre-seed timing
5. Name the first three ambassador instructors`};

const mvp=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FitLoop: full classes, zero chasing</title>
<style>
:root{--ink:#10231f;--sage:#2f7d6d;--clay:#d4532f;--sand:#f6f1ea;--mist:#e3ece9;--amber:#f2b33d}
*{box-sizing:border-box}body{margin:0;font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--sand)}
a{color:inherit}.w{max-width:1080px;margin:0 auto;padding:0 20px}
nav{display:flex;justify-content:space-between;align-items:center;padding:18px 0}.logo{font-weight:800;font-size:22px;color:var(--sage)}
.btn{display:inline-block;border:0;border-radius:12px;padding:12px 18px;font:700 16px system-ui,sans-serif;cursor:pointer;background:var(--clay);color:#fff;text-decoration:none}
.btn.alt{background:#fff;color:var(--ink);border:1.5px solid #cfd9d5}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:32px;align-items:center;padding:28px 0 48px}
h1{font-size:clamp(34px,5vw,52px);line-height:1.05;margin:0 0 14px;letter-spacing:-.02em}h2{font-size:30px;margin:0 0 16px;letter-spacing:-.01em}
.sub{font-size:19px;color:#36504a;max-width:36ch;margin:0 0 22px}
.app{background:#fff;border-radius:22px;padding:16px;box-shadow:0 8px 24px rgba(16,35,31,.08)}
.days{display:flex;gap:6px;margin-bottom:12px}.days button{flex:1;border:1.5px solid #cfd9d5;background:#fff;border-radius:10px;padding:8px 0;font:700 14px system-ui,sans-serif;cursor:pointer}
.days button[aria-selected=true]{background:var(--sage);border-color:var(--sage);color:#fff}
.cls{display:grid;grid-template-columns:44px 1fr auto;gap:12px;align-items:center;padding:10px;border-radius:14px;background:var(--mist);margin-bottom:8px}
.ring{width:44px;height:44px}.ring circle{fill:none;stroke-width:5}.cls b{display:block}.cls small{color:#4c6560}
.cls button{border:0;border-radius:10px;padding:9px 12px;font:700 14px system-ui,sans-serif;cursor:pointer;background:var(--sage);color:#fff;min-width:96px}
.cls button.wait{background:var(--amber);color:var(--ink)}.cls button.on{background:#fff;color:var(--ink);border:1.5px solid #9fb5af}
.toast{min-height:24px;font-size:14px;color:var(--sage);font-weight:700}
.feat{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:12px 0 48px}.card{background:#fff;border-radius:18px;padding:20px}.card h3{margin:0 0 6px}
.price{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.plan{background:#fff;border-radius:18px;padding:22px;border:2px solid transparent}.plan.hi{border-color:var(--clay)}
.plan b{font-size:30px}.plan ul{padding-left:18px;color:#36504a}.sec{padding:40px 0}
details{background:#fff;border-radius:14px;padding:14px 16px;margin-bottom:8px}summary{font-weight:700;cursor:pointer}
form{display:flex;gap:8px;flex-wrap:wrap}input{flex:1 1 220px;font:16px system-ui,sans-serif;padding:12px;border-radius:12px;border:1.5px solid #cfd9d5}
.small{font-size:13px;color:#4c6560}footer{padding:30px 0;color:#4c6560;font-size:14px}
:focus-visible{outline:3px solid var(--amber);outline-offset:2px}
@media(max-width:780px){.hero,.feat,.price{grid-template-columns:1fr}}
</style></head><body>
<div class="w"><nav><span class="logo">FitLoop</span><a class="btn alt" href="#pricing">Pricing</a></nav>
<section class="hero"><div><h1>Full classes. Zero chasing.</h1><p class="sub">Members book and pay from one link, get reminders on WhatsApp, and cancelled spots refill themselves.</p><a class="btn" href="#join">Start your free 14 days</a> <a class="btn alt" href="#demo">Try the booking page</a></div>
<div class="app" id="demo" aria-label="Sample studio timetable"><div class="small">Sample data · Studio Salma, Maarif</div><div class="days" role="tablist"></div><div id="list"></div><div class="toast" id="toast" aria-live="polite"></div></div></section>
<section class="feat"><div class="card"><h3>Waitlists that fill themselves</h3><p>When someone cancels, the next member gets the spot and a WhatsApp message.</p></div><div class="card"><h3>Paid before they arrive</h3><p>Packs and memberships paid online, in dirhams.</p></div><div class="card"><h3>Live this afternoon</h3><p>Send a photo of your schedule. We set it up for you.</p></div></section>
<section class="sec" id="pricing"><h2>Simple pricing</h2><div class="price"><div class="plan"><h3>Starter</h3><b>390 MAD</b>/month<ul><li>Up to 100 members</li><li>Booking link</li><li>WhatsApp reminders</li></ul></div><div class="plan hi"><h3>Founding studio</h3><b>490 MAD</b>/month for life<ul><li>Everything in Studio</li><li>Done-for-you setup</li><li>First 30 studios only</li></ul></div><div class="plan"><h3>Studio</h3><b>690 MAD</b>/month<ul><li>Unlimited members</li><li>Waitlists and packs</li><li>Owner dashboard</li></ul></div></div></section>
<section class="sec"><h2>Questions</h2><details><summary>Do my members need an app?</summary><p>No. They book from a link and get reminders on WhatsApp.</p></details><details><summary>How long is setup?</summary><p>Usually under an hour. We import your schedule for you.</p></details><details><summary>Can members still pay cash?</summary><p>Yes. Online packs are an extra option.</p></details><details><summary>What if it does not work for us?</summary><p>If FitLoop does not recover its fee in no-shows within 60 days, the next 3 months are free.</p></details></section>
<section class="sec" id="join"><h2>Claim a founding spot</h2><form id="f"><label class="small" for="em" style="flex-basis:100%">Studio email</label><input id="em" type="email" required placeholder="hello@yourstudio.ma"><button class="btn">Join</button></form><p class="small" id="ok">Demo form: nothing is sent.</p></section>
<footer>FitLoop · a Venture Lab product demo</footer></div>
<script>
var D=['Mon','Tue','Wed','Thu','Fri'],cur=0,names=['Leila','Omar','Sara','Hind','Yanis'];
var C=[[['Vinyasa flow','07:00','Salma',12,11],['Reformer pilates','12:30','Nora',8,8],['Yin yoga','19:00','Salma',14,9]],[['Power yoga','07:00','Adil',12,6],['Mat pilates','18:00','Nora',10,10]],[['Hatha','09:00','Salma',14,7],['Reformer pilates','19:00','Nora',8,7]],[['Boxing fit','07:30','Adil',12,12],['Vinyasa flow','19:00','Salma',12,10]],[['Sunset yoga','18:30','Salma',16,15]]];
var mine={},wait={};
function ring(t,c){var p=Math.min(1,t/c),r=18,l=2*Math.PI*r;return '<svg class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" stroke="#cfd9d5"/><circle cx="22" cy="22" r="18" stroke="'+(p>=1?'#f2b33d':'#2f7d6d')+'" stroke-dasharray="'+(l*p)+' '+l+'" transform="rotate(-90 22 22)"/></svg>'}
function draw(){var t=document.querySelector('.days');t.innerHTML=D.map(function(d,i){return '<button role="tab" aria-selected="'+(i===cur)+'" data-d="'+i+'">'+d+'</button>'}).join('');
document.getElementById('list').innerHTML=C[cur].map(function(c,i){var k=cur+'-'+i,full=c[4]>=c[3],lab=mine[k]?'Cancel':wait[k]?'Leave waitlist':full?'Join waitlist':'Book';return '<div class="cls">'+ring(c[4],c[3])+'<div><b>'+c[0]+'</b><small>'+c[1]+' · '+c[2]+' · '+Math.max(0,c[3]-c[4])+' spots left</small></div><button data-k="'+k+'" class="'+(mine[k]?'on':full&&!wait[k]?'wait':'')+'">'+lab+'</button></div>'}).join('')}
document.querySelector('.days').onclick=function(e){var b=e.target.closest('[data-d]');if(b){cur=+b.dataset.d;draw()}};
document.getElementById('list').onclick=function(e){var b=e.target.closest('[data-k]');if(!b)return;var k=b.dataset.k,p=k.split('-'),c=C[+p[0]][+p[1]],msg='';
if(mine[k]){var wasFull=c[4]>=c[3];delete mine[k];if(wasFull){msg='Cancelled. '+names[Math.floor(Math.random()*5)]+' was promoted from the waitlist and got a WhatsApp message.'}else{c[4]--;msg='Cancelled. Your spot is free for someone else.'}}
else if(wait[k]){delete wait[k];msg='You left the waitlist.'}
else if(c[4]>=c[3]){wait[k]=1;msg='You are #1 on the waitlist. We will message you on WhatsApp if a spot opens.'}
else{mine[k]=1;c[4]++;msg='Booked! Reminder set for 2 hours before class.'}
document.getElementById('toast').textContent=msg;draw()};
document.getElementById('f').onsubmit=function(e){e.preventDefault();document.getElementById('ok').textContent='Thanks! A founding spot is held for you (demo: nothing was sent).'};
draw();
</script></body></html>`;

const polish=mvp
  .replace('--clay:#d4532f','--clay:#b8431f')
  .replace('<div class="days" role="tablist"></div>','<div class="days" role="tablist" aria-label="Day of the week"></div>')
  .replace('<h2>Claim a founding spot</h2>','<h2>Claim a founding spot</h2><p class="small"><b>12 of 30</b> founding spots left.</p>')
  .replace('<section class="sec"><h2>Questions</h2>','<p class="small" style="background:#fff;border-radius:14px;padding:12px 16px;margin:16px 0 0"><b>Guarantee:</b> if FitLoop does not recover its fee in no-shows within 60 days, your next 3 months are free.</p></section><section class="sec"><h2>Questions</h2>')
  .replace('@media(max-width:780px){.hero,.feat,.price{grid-template-columns:1fr}}','@media(max-width:780px){.hero,.feat,.price{grid-template-columns:1fr}}@media(max-width:420px){.cls{grid-template-columns:44px 1fr}.cls button{grid-column:1/-1}}')
  .replace('<footer>FitLoop · a Venture Lab product demo</footer>','<footer>FitLoop v2 · a Venture Lab product demo</footer>');

const gates={
thesis:{score:68,decision:'go',headline:'A real, frequent, costly pain in a reachable niche; every number is still an estimate.',rationale:'The job is sharp and the beachhead is dense and word-of-mouth driven. The goal math needs about 290 studios, which is plausible across several cities but not in Casablanca alone. Proceed to discovery and prove the pain with real owners.',risks:['Willingness to pay is unproven','Casablanca alone cannot reach the goal','Local payment friction'],conditions:['Book 10 owner interviews before building anything','Quantify no-shows with real studios'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Casablanca yoga and pilates studios','Core job: fill classes and get paid upfront without chasing','Goal: $15k monthly revenue in 12 months'],kpis:[{label:'Studios needed for goal',value:'≈290',basis:'estimate'},{label:'Casablanca studios',value:'≈160',basis:'estimate'},{label:'LTV:CAC',value:'≈16:1',basis:'estimate'}],next_focus:'Talk to owners and confirm the no-show pain in their own numbers.'},
discover:{score:71,decision:'go',headline:'Clear beachhead and a sharp WhatsApp-native position; the interviews still need to happen.',rationale:'Choosing yoga and pilates studios is well argued, and the subcategory position avoids a head-on fight with global platforms. The interview kit is strong and Mom Test compliant. The score stays capped until the founder logs real conversations.',risks:['Position assumes WhatsApp reminders are allowed and affordable','Personas are hypotheses'],conditions:['Log at least 5 interviews in the evidence ledger','Define the offer around the no-show loss'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Casablanca yoga and pilates studios, 20+ weekly classes','Position: the WhatsApp-native booking desk for boutique studios','Goal: $15k monthly revenue in 12 months'],kpis:[{label:'Studios in first district',value:'≈45',basis:'estimate'},{label:'Interviews logged',value:'0',basis:'evidence'}],next_focus:'Turn the position into an offer owners cannot ignore.'},
define:{score:74,decision:'go',headline:'An irresistible founding offer with a guarantee the studio can honour, and a tight 6-week MVP.',rationale:'The value equation is strong: same-day setup and a no-show guarantee remove the risk. Pricing in dirhams with a founding tier creates honest urgency. The spec is scoped to one job and the design direction is buildable.',risks:['The guarantee could be costly if no-shows do not fall','WhatsApp template approval timing'],conditions:['Pre-sell the founding plan before building past the MVP','Validate prices in conversations'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Casablanca yoga and pilates studios','Position: the WhatsApp-native booking desk','Offer: Founding Studio, done-for-you setup, 60-day no-show guarantee','Pricing: Starter 390, Studio 690, Founding 490 MAD a month','MVP: booking link, packs, waitlist, WhatsApp reminders'],kpis:[{label:'Founding price',value:'490 MAD/mo',basis:'estimate'},{label:'Gross margin',value:'≈85%',basis:'estimate'}],next_focus:'Prove owners will commit money before a big build.'},
validate:{score:62,decision:'go',headline:'Conditional go: the experiments are well designed, but no evidence is logged yet.',rationale:'The smoke test and the pre-sale sprint are cheap, fast and decisive, with clear lines in the sand. The ledger is empty, so the thesis is unproven; the studio proceeds to a small build only so pilots have something real to use.',risks:['Building ahead of evidence','Smoke-test sample may be too small'],conditions:['Keep the build to the 6-week appetite','Log the pre-sale results before the launch gate'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Casablanca yoga and pilates studios','Offer: Founding Studio at 490 MAD a month, first 30 only','One metric: prepaid pilots, 5 by day 21','Channels to test: Instagram audit ads, field visits, instructor DMs'],kpis:[{label:'Prepaid pilots target',value:'5 by day 21',basis:'estimate'},{label:'Evidence logged',value:'0',basis:'evidence'}],next_focus:'Ship a working booking page pilots can use this month.'},
build:{score:76,decision:'go',headline:'A working product ships: booking, waitlist promotion, pricing and signup run in the browser.',rationale:'v1 covered the core job; Rhea\'s review caught real accessibility and mobile issues and v2 fixed them. The technical plan is boring in the right way. It is a credible pilot front end, not yet a production system.',risks:['The single page is a front end; payments and messaging are still to build','Accessibility needs a real audit'],conditions:['Put v2 in front of 3 pilot studios','Start the WhatsApp template approval now'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Casablanca yoga and pilates studios','Offer: Founding Studio at 490 MAD a month','Product: v2 single-page booking demo shipped','Stack: Next.js, Postgres, WhatsApp Business API, local card gateway'],kpis:[{label:'Product builds',value:'2',basis:'evidence'},{label:'Setup target',value:'<60 min',basis:'estimate'}],next_focus:'Launch to the first district and win the founding 30.'},
launch:{score:74,decision:'go',headline:'A focused launch on 45 studios in two districts, with ads, content and sales all saying the same thing.',rationale:'The plan saturates a small, connected niche before spending on ads, which suits the market. Hooks are specific and the objection handling is strong. Success depends on the ambassador loop, which is untested.',risks:['Ambassador incentive may be too weak','Ad CAC unknown in this market'],conditions:['Measure referral share weekly','Cap paid spend until CAC is known'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Maarif and Gauthier yoga and pilates studios','Offer: Founding Studio at 490 MAD a month','Channels: ambassadors, member-side links, field visits, Reels','Milestone: 100 studios by week 20'],kpis:[{label:'Studios by week 20',value:'100',basis:'estimate'},{label:'Ad budget, 30 days',value:'6,000 MAD',basis:'estimate'}],next_focus:'Build the machine: retention, loops, metrics and money.'},
scale:{score:72,decision:'go',headline:'A coherent path to $15k monthly revenue in about 12 months on the base case; the next 21 days of evidence decide it.',rationale:'Retention, loops and the scorecard reinforce each other, and the model reaches the goal in month 12 on the base case and month 19 on the bear case. The memo is honest that nothing is evidenced yet. Fund only after 30 paying studios.',risks:['Churn above 5% breaks the model','Founder bandwidth before the first hire'],conditions:['Run the 90-day rocks','Raise only after 30 paying studios'],facts:['Venture: FitLoop, booking desk for boutique studios','Beachhead: Maarif and Gauthier yoga and pilates studios','Offer: Founding Studio at 490 MAD a month','North Star: weekly paid bookings through FitLoop','Funding: pre-seed of about $250k after 30 paying studios','Goal: $15k monthly revenue, base case month 12'],kpis:[{label:'Goal reached (base)',value:'Month 12',basis:'estimate'},{label:'Pre-seed',value:'≈$250k',basis:'estimate'},{label:'Monthly churn target',value:'<3%',basis:'estimate'},{label:'Evidence logged',value:'0',basis:'evidence'}],next_focus:'Book the 10 interviews and sign 5 prepaid pilots.'}};

return {name:'FitLoop',idea:'A booking and payments app for boutique fitness studios in Casablanca that fills classes and ends no-shows',goal:'$15k in monthly revenue within 12 months',model:'B2B SaaS',market:'Morocco, French and Arabic',docs,gates,product:{mvp,polish}};
})();
