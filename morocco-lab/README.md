# Morocco Quant Lab: OR & Applied Math on a Real Economy

A reproducible lab for applying operations research, Monte Carlo simulation, stochastic modelling and
optimization to real policy questions. The first study is **Morocco's economy and its startup
ecosystem, benchmarked against the United States**. Findings are in **[REPORT.md](REPORT.md)**.

```bash
pip install -r requirements.txt
python run_all.py            # ~75 s: writes results/*.json, figures/*.png, results/run_log.txt
python data/fetch_data.py    # refresh macro series from the World Bank API (needs api.worldbank.org access)
```

## Structure

| Path | What it is |
|---|---|
| `data/snapshot.py` | Every input, with **source, date, (low, high) range and a quality flag** (`reported` / `approx` / `assumption`) |
| `data/fetch_data.py` | World Bank WDI refresh. It prints any snapshot values that differ from the live API |
| `lab/ecosystem_sim.py` | Vectorized stochastic simulator of the startup pipeline (pre-seed → seed → pre-A → A → B → C+ → unicorn) with capital rationing and policy levers. It has a `fluid` (mean-field) mode used for verification |
| `lab/m1_macro_convergence.py` | Regime-switching Monte Carlo of Moroccan growth (normal / drought / global shock), GDP per capita (PPP) as % of the US to 2050, and convergence algebra |
| `lab/m2_policy_optimization.py` | Simulation optimization of the MAD 1.3bn Digital Morocco 2030 startup budget: CRN grid search, local refinement, independent validation, KKT check, budget shadow price, EVPI |
| `lab/m3_gap_vs_usa.py` | Morocco vs US metrics, and the Monte Carlo growth rates needed to reach x% of US VC intensity |
| `results/`, `figures/` | Outputs (JSON + PNG) |
| `lab/export_dashboard.py`, `dashboard/` | Builds `dashboard/morocco_lab_results.json` and the page (`dashboard/index.html`) for the interactive dashboard: [Morocco Startup Quant Study](https://claude.ai/artifact/EZrzwC1ggGSk2u5Wi6JHpv) |

## Methods and how each result is certified

| Model | Method | Certificate |
|---|---|---|
| Macro growth | Regime-switching model fitted to 2000–2025. Parameter uncertainty via posterior draws (normal mean, Beta drought probability) | Moment check: simulated mean 3.60% (sd 3.17) vs history 3.75% (sd 2.83) |
| Ecosystem simulator | Binomial/Poisson stage transitions, GBM capital supply, rationing of A/B/C rounds | With σ = 0 the stochastic mean equals the fluid model within its CI (4.248 ± 0.063 vs 4.259) |
| A→B hazard | Bayesian: Jeffreys prior updated with ~0 Series B rounds over ~24 Series-A company-years → Beta(0.5, 24.5) | Data-driven, not assumed |
| Budget optimization | Grid on the simplex (286 points) + refinement (step MAD 32.5M), 3,000 CRN scenarios, then 20,000 fresh scenarios | **KKT**: the marginal values of the funded levers are equal within CI (+0.082, +0.091, +0.093 per MAD 0.1bn). The unfunded lever's marginal value is lower (−0.04 ± 0.05) |
| Plan comparison | Paired differences with common random numbers | 95% CIs on every difference |

## Assumptions you should challenge (they drive the results)

1. **Policy elasticities** (`a_fund`, `a_build`, `a_talent`, `a_market` in `lab/ecosystem_sim.py`) are *priors*, not
   estimates. They are deliberately wide (geometric sd 1.6–1.8). No public causal evaluation of Moroccan startup
   programmes exists yet. That is exactly why the lab computes **EVPI**.
2. Series B / C+ round sizes ($20M / $50M) and the C+ → unicorn hazard are assumptions borrowed from emerging-market benchmarks.
3. In the model, early rounds get capital before late rounds when supply is short. This produces the crowding-out of
   scale-ups by more early-stage startups. It is plausible for a shallow local market, but it is a modelling choice.
4. Macro series for 2000–2017 are flagged `approx`. Run `fetch_data.py` before citing them.

## Extending the lab
Add a module in `lab/`, read its inputs from `data/snapshot.py` (with sources), write `results/<name>.json` and
`figures/<name>.png`, and attach at least one certificate. Next study ideas: a water–energy–agriculture nexus LP
(drought risk is the largest macro shock in M1), port and logistics capacity for Tanger Med (queueing + MIP),
youth-unemployment and skills matching (assignment / min-cost flow), and a renewable-energy capacity expansion
stochastic program (Noor/wind + green hydrogen).
