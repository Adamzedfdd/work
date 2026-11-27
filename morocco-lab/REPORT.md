# Morocco's Startup Ecosystem vs the United States: A Quantitative Assessment

*Morocco Quant Lab, November 2026. All numbers are reproducible with `python run_all.py`. Inputs and sources are in `data/snapshot.py`.*

## Bottom line

1. **"Compete with the USA" must be defined precisely, because the gap is extreme.** In 2025 Morocco's VC per
   capita was **$2.95 against $938 in the US (0.31%)**. VC as a share of GDP was **0.066% against 1.06% (6.2%)**,
   and R&D was 0.5% of GDP against 3.4%. Matching US VC *intensity* by 2035 would need **43%/yr growth for a decade**.
   Reaching 25% of it by 2035 needs **24%/yr**. That is hard but has precedents.
2. **Macro convergence is slow under any plausible path.** On historical growth, Morocco's GDP per capita (PPP) goes
   from 13.1% of the US to a median **18.4% by 2050** (90% band 13.9–23.8%). A sustained reform scenario
   (+1 to 2.5 pp of growth) gives **23.7%** (16.8–32.9%). The probability of reaching 50% of the US by 2050 is
   essentially **zero** in both scenarios.
3. **The binding constraint is the Series B gap, not the number of startups.** There were 48 rounds in 2025 and
   **zero public Series B rounds**. The Bayesian posterior for the annual Series A → B hazard is about 2%. Comparable
   US hazards are on the order of 20%.
4. **Optimal use of the MAD 1.3bn startup envelope:** about **80% to a late-stage fund-of-funds / co-investment
   vehicle**, about 12% to market access and about 8% to talent, with **no extra money for venture building**. This
   lifts expected scale-ups in 2035 by **+1.21 ± 0.06 (+33%)** compared with a stylized version of the current split.
   It lifts them by +1.70 compared with doing nothing.
5. **There is a trade-off between the government's KPIs.** The venture-building-heavy split produces more startups
   (268 alive in 2030, median) but fewer scale-ups. The optimized split gives 189 alive startups but 4.87 expected
   scale-ups. Neither reaches 3,000 startups by 2030 from the funded-company base.
6. **The official funding target is out of reach on current dynamics.** MAD 7bn (about $750M per year) by 2030 needs
   **47%/yr growth**. Funding grew 14.2% in 2024→2025. In 20,000 simulated scenarios, **none** reaches it under any of
   the plans. A 1–2 unicorn target by 2030 has a **4.6–10.6%** probability.
7. **Knowing "what works" is worth a lot.** The expected value of perfect information on programme effectiveness is
   **0.40 scale-ups**, about what MAD 0.4–0.5bn of extra budget buys. That justifies serious money for randomized pilots
   and rigorous programme evaluation.

## 1. Where Morocco stands (M3)

| Metric (2025) | Morocco | USA | Morocco as % of US |
|---|---|---|---|
| VC per capita | $2.95 | $938 | 0.31% |
| VC as % of GDP | 0.066% | 1.06% | 6.2% |
| R&D as % of GDP | 0.5% | 3.4% | 15% |
| GDP per capita, PPP | ~$9,800 | ~$75,000 | 13% |
| VC deals per million people | 1.3 | 45 | 2.9% |

![gap](figures/m3_gap_bars.png)

**Required growth of Moroccan VC funding** (Monte Carlo over the measurement scope, GDP level and nominal growth; median [90% interval]):

| Target | by 2030 | by 2035 | by 2040 |
|---|---|---|---|
| 10% of US VC intensity | 21% [16–26] | 13% [10–17] | 11% [8–14] |
| 25% of US VC intensity | 45% [40–51] | **24% [21–28]** | 18% [15–21] |
| 50% of US VC intensity | 67% [60–74] | 33% [30–37] | 24% [21–27] |
| 100% of US VC intensity | 92% [84–99] | 43% [39–47] | 30% [26–33] |

*Interpretation:* "25% of US intensity by 2035" is a realistic, ambitious definition of "competing". It means about
0.26% of GDP in VC, about $650M per year at 2035 GDP. Note that the two main data providers disagree by 26% on
Morocco's 2025 total ($108M from UM6P, $80M from Partech), so the measurement itself needs fixing.

![funnel](figures/m3_stage_funnel.png)

## 2. Macro convergence (M1)

The growth process has three regimes, fitted to 2000–2025. Normal years average **4.66%** (sd 1.34). **Drought years**
(7 of 26) average **2.46%**. There is one global shock (2020: −7.2%, followed by a rebound). Rain, not markets, is the
largest source of macro volatility. That points to a second study: a water–agriculture stochastic program.

![growth](figures/m1_growth_history.png)
![convergence](figures/m1_convergence_fan.png)

**Convergence algebra.** If US per-capita growth is 1.5%, the years for Morocco to reach a share of US income are:

| Morocco per-capita growth | 3% | 4% | 5% | 6% | 7% |
|---|---|---|---|---|---|
| Years to 25% of US | 44 | 27 | 19 | 15 | 12 |
| Years to 50% of US | 92 | 55 | 40 | 31 | 25 |

Only sustained per-capita growth of 6–7%, which is East Asian performance, gets Morocco to a quarter of US income
within a generation. The startup ecosystem is one of the few levers that can raise productivity growth that much.
It cannot do it alone.

## 3. Optimizing the startup budget (M2): the OR core

**Model.** The simulator is a stochastic stage-transition model calibrated to the 2025 funnel: 18 pre-seed, 17 seed,
7 pre-A, 6 Series A and 0 Series B rounds. Annual advance and death probabilities are drawn from priors. The
Series A → B hazard is a Bayesian posterior. VC supply follows a geometric random walk (drift about 10%,
volatility 25–40%). When late-stage demand exceeds supply, A/B/C rounds are **rationed**. There are four policy levers
with concave (log) responses and wide uncertainty on their effectiveness. The objective is expected companies at
Series B or later in 2035.

**Results** (validated on 20,000 fresh scenarios, budget MAD 1.3bn over 2026–2030):

| Plan (MAD bn: FUND / BUILD / TALENT / MARKET) | E[scale-ups 2035] | P(≥5) | P(unicorn ≤2030) | P(unicorn ≤2035) | Optimized gains vs this plan |
|---|---|---|---|---|---|
| No programme | 3.17 ± 0.05 | 22% | 4.6% | 14.3% | +1.70 ± 0.05 |
| Stylized current split (0.25 / 0.75 / 0.15 / 0.15) | 3.66 ± 0.06 | 25% | 7.6% | 20.9% | +1.21 ± 0.06 |
| Equal split | 4.03 ± 0.07 | 28% | 10.2% | 25.7% | +0.84 ± 0.06 |
| **Optimized (1.04 / 0 / 0.10 / 0.16)** | **4.87 ± 0.07** | **38%** | 10.6% | **28.3%** | — |

![plans](figures/m2_plans.png)

**Optimality certificate (KKT).** At the optimum, one more MAD 0.1bn is worth +0.082 ± 0.045 (FUND),
+0.091 ± 0.046 (TALENT) and +0.093 ± 0.049 (MARKET) scale-ups. These are equal within their CIs, as stationarity
requires. BUILD sits at its bound with a lower marginal value (−0.04 ± 0.05), as complementary slackness requires.
The result is robust: in every conditional analysis (each lever's effectiveness in its bottom or top third),
BUILD stays at 0 and FUND stays at MAD 0.9–1.2bn.

**Why venture building gets nothing.** In a market where capital is short, more early-stage companies compete for the
same scarce local money, which crowds out the rounds that create scale-ups. The marginal startup is worth less than
the marginal Series B.

**Budget shadow price (diminishing returns):**

| Budget (MAD bn) | 0 | 0.65 | 1.3 | 2.6 | 3.9 |
|---|---|---|---|---|---|
| E[scale-ups 2035] | 3.17 | 4.20 | 4.85 | 5.83 | 6.60 |

![frontier](figures/m2_budget_frontier.png)

The first MAD 0.65bn buys about 1.6 scale-ups per MAD bn. Beyond 1.3bn it buys about 0.75 per bn. If the separate
MAD 2.5bn of mobilized financing is added, the optimal split of the *extra* money is about **60% FUND and 40% talent
and market access**. At MAD 2.6bn the optimum is 1.82 / 0 / 0.26 / 0.52, and at 3.9bn it is 2.73 / 0 / 0.78 / 0.39.
Late-stage capital stays the backbone, but complementary levers gain share as budgets grow.

**The funding cliff.** Funding drops in 2031 when the programme stops. The fix is an *evergreen* vehicle: a
fund-of-funds that recycles its returns, rather than a five-year grant envelope.

![fan](figures/m2_funding_fan.png)

**Capital volatility is itself costly.** With the same expected capital but no volatility, expected scale-ups rise from
3.11 to 4.25 (+37%). Put the other way, volatility costs about 27%, a Jensen's-inequality effect through rationing.
Counter-cyclical public co-investment that smooths supply has value beyond its size.

## 4. Recommendations

1. **Redefine the goal**: reach 25% of US VC intensity by 2035 (about 0.26% of GDP), and target scale-ups (Series B+)
   rather than startup counts.
2. **Close the Series B gap first**: an evergreen, counter-cyclical fund-of-funds that co-invests 1:1 to 1:3 alongside
   international VCs. 68% of 2025 funding already involved a foreign investor, so co-investment uses an existing channel.
3. **Then talent and market access** (procurement, sandboxes, Africa and EU expansion). They take about 40% of any
   budget above MAD 1.3bn. BUILD stays at zero at every budget level tested.
4. **Evaluate before scaling**: EVPI ≈ 0.40 scale-ups. Run randomized pilots and publish programme data, then re-run
   this lab with estimated elasticities in place of priors.
5. **Fix measurement**: one official ecosystem dataset. A 26% disagreement between providers is a planning risk in itself.

## 5. Limitations

The policy elasticities are priors, not causal estimates, and the optimal split depends on them. The conditional
analysis shows the main conclusions (FUND first, no extra BUILD) are robust across their range, but the exact
percentages are not. Series B/C round sizes and the C+ → unicorn hazard are emerging-market assumptions. The 2000–2017
growth figures are approximate until refreshed with `data/fetch_data.py`. This is a decision-support model, not a forecast
of what will happen.

## Sources
UM6P Morocco Startup Ecosystem Report 2025 ([Morocco World News](https://www.moroccoworldnews.com/2026/08/333604/um6p-report-moroccos-startup-funding-spread-across-more-companies-in-2025/), [Hespress](https://fr.hespress.com/484438-startups-lecosysteme-national-franchit-un-cap-mais-bute-encore-sur-la-serie-b.html)) ·
[Médias24 / Partech 2025](https://medias24.com/2026/01/28/startups-technologiques-au-maroc-80-m-leves-en-2025-hausse-du-nombre-de-deals-1618587/) ·
[Partech Africa Tech VC Report 2025](https://partech-admin.prod.unomena.io/media/documents/2025_Partech-Africa-Tech-VC-Report.pdf) ·
[MAD 1.3bn startup envelope](https://www.moroccoworldnews.com/2025/12/271730/morocco-commits-mad-1-3-billion-to-boost-startups-under-digital-2030-strategy/) ·
[1–2 unicorns target](https://www.atalayar.com/en/articulo/economy-and-business/morocco-plans-to-have-two-startups-in-the-unicorn-club-by-2030/20241128080000207967.html) ·
[NVCA 2026 Yearbook](https://nvca.org/?p=124853) · [PitchBook-NVCA Q4 2025](https://nvca.org/wp-content/uploads/2026/01/q4-2025-pitchbook-nvca-venture-monitor.pdf) ·
[World Bank, Jul 2026](https://www.worldbank.org/en/news/press-release/2026/07/23/public-investment-powers-morocco-s-strongest-growth-in-a-decade) ·
[IMF 2026 Article IV](https://www.imf.org/-/media/files/publications/cr/2026/english/1marea2026001-source-pdf.pdf) ·
[WIPO GII 2025](https://www.wipo.int/edocs/gii-ranking/2025/ma.pdf), [GII 2026](https://www.wipo.int/edocs/gii-ranking/2026/ma.pdf)
