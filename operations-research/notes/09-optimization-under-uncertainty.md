# 09 — Optimization Under Uncertainty

Real data is uncertain: demand, yields, prices, travel times. There are four main paradigms:
**stochastic programming** (optimize the expectation over a distribution), **robust optimization** (protect against the
worst case in a set), **chance constraints** (constraints that hold with high probability) and
**distributionally robust optimization** (worst case over a set of distributions).

---

## 1. Two-stage stochastic programming with recourse
`min cᵀx + E_ξ[Q(x, ξ)]`, where `Q(x, ξ) = min {qᵀy : Wy = h(ξ) − T(ξ)x, y ≥ 0}`.
- `x` = here-and-now decisions, `y` = wait-and-see recourse after `ξ` is revealed.
- With finitely many scenarios, the **extensive form (deterministic equivalent)** is one big LP. Lab 08 builds it.
- `E[Q(x, ξ)]` is **convex piecewise-linear** in `x`, which makes decomposition possible.

**Measuring the value of modelling uncertainty** (Lab 08, Farmer problem, a max problem):
- **WS** (wait-and-see / perfect information) = 115,406. **RP** (recourse problem) = 108,390.
  **EEV** (expected value of the mean-value solution) = 107,240.
- **EVPI = WS − RP = 7,016**: the most you should pay for a perfect forecast.
- **VSS = RP − EEV = 1,150**: the gain from solving the stochastic model instead of plugging in averages.
- Always `EEV ≤ RP ≤ WS` for max problems. The mean-value solution plants *more* beets (300 vs 250 acres) because it ignores
  the downside of exceeding the beet quota in good years. Jensen's inequality is at work.

## 2. Algorithms
- **L-shaped method** (Van Slyke–Wets) = Benders for SP. The master is `min cᵀx + θ` subject to optimality cuts
  `θ ≥ πₖᵀ(h − Tx)` built from the scenario-subproblem duals, plus feasibility cuts. A multi-cut variant adds one θ per scenario.
- **Progressive hedging** (Rockafellar–Wets): scenario decomposition with an augmented Lagrangian on non-anticipativity.
  Easy to parallelize, and a good heuristic for stochastic MIPs.
- **Sample average approximation (SAA)**: sample N scenarios and solve. Statistical bounds: the SAA optimum is biased
  *optimistically*, so `E[ẑ_N] ≤ z*` for min problems. Evaluate the candidate on a large independent sample for an upper bound.
  That gives a confidence interval on the optimality gap (Mak–Morton–Wood).
- **Multistage**: scenario trees. **SDDP** (stochastic dual dynamic programming, Pereira–Pinto 1991) is used for
  hydro-thermal scheduling across Latin America (Brazil's dispatch planning, for example). It assumes stagewise independence.
- **Stochastic integer programs**: integer recourse destroys convexity. Use integer L-shaped methods or Lagrangian dual decomposition.

## 3. Risk measures
Expectation is risk-neutral. Coherent risk measures (Artzner et al.) include **CVaR_α** (the mean of the worst (1−α) tail).
- Rockafellar–Uryasev: `CVaR_α(L) = min_t { t + E[(L − t)⁺]/(1 − α) }`, which is **LP-representable** with scenarios.
- VaR is a quantile, not coherent, and nonconvex in scenario form.
- Mean-CVaR portfolio optimization, and risk-averse SDDP.

## 4. Chance constraints
`P(aᵀx ≤ b) ≥ 1 − ε`. They are nonconvex in general.
- Gaussian `a ~ N(ā, Σ)`: equivalent to the SOCP `āᵀx + Φ⁻¹(1−ε)‖Σ^{1/2}x‖ ≤ b` when `ε ≤ 0.5`.
- Scenario approach (Calafiore–Campi): enforce the constraint on N samples. `N ≈ (2/ε)(ln(1/β) + d)` samples suffice with
  confidence 1 − β, where d is the number of decision variables.
- Big-M MIP for sample-based chance constraints. A CVaR inner approximation is convex.

## 5. Robust optimization (Ben-Tal, El Ghaoui, Nemirovski; Bertsimas)
`min cᵀx  s.t. aᵢᵀx ≤ bᵢ ∀ aᵢ ∈ Uᵢ`. Reformulate with duality into a tractable **robust counterpart**:

| Uncertainty set U | Robust counterpart |
|---|---|
| Box `|aⱼ − āⱼ| ≤ âⱼ` | LP: `āᵀx + âᵀ|x| ≤ b` (very conservative) |
| Ellipsoid `a = ā + Pu, ‖u‖₂ ≤ 1` | SOCP: `āᵀx + ‖Pᵀx‖₂ ≤ b` |
| Polyhedral `{a : Da ≤ d}` | LP via LP duality |
| **Budget (Bertsimas–Sim)**: at most Γ coefficients deviate | LP with `n + 1` extra variables; Γ tunes conservatism |

- General recipe: the inner `max_{a∈U} aᵀx` is a convex problem. Replace it by its dual, which is a minimization, and drop the min.
  The general tool is the **support function / conjugate duality**.
- **Adjustable robust optimization (ARO)**: recourse decisions that depend on the revealed uncertainty. Linear decision rules
  `y(ξ) = y₀ + Yξ` keep it tractable.
- The **price of robustness**: what nominal performance you trade for protection. Report it.

## 6. Distributionally robust optimization (DRO)
`min_x sup_{P ∈ 𝒫} E_P[f(x, ξ)]`. The ambiguity set `𝒫` can be:
- **Moment-based** (known mean and covariance), which gives SDPs (Delage–Ye).
- **Wasserstein ball** around the empirical distribution (Mohajerin Esfahani–Kuhn 2018). Finite-sample guarantees,
  tractable reformulations, and links to regularization in ML.
- φ-divergence balls (KL, χ²).
DRO interpolates between SAA (radius 0) and robust optimization (large radius).

## 7. Data-driven and contextual decisions
- **Predict-then-optimize** (estimate demand, then optimize) versus **integrated estimation and optimization**.
- **SPO+ loss** (Elmachtoub–Grigas) trains predictors for decision quality. Bertsimas–Kallus "from predictive to prescriptive
  analytics" uses kNN or tree-weighted SAA.
- Conformal prediction is used to build uncertainty sets with coverage guarantees.

## Exercises
1. Implement the L-shaped method for the Farmer problem (Lab 08 Ex. 2) and plot the bounds converging.
2. Extend Lab 08 to 27 scenarios and run SAA with N ∈ {10, 50, 200} to estimate the optimality-gap confidence interval.
3. Derive the Bertsimas–Sim robust counterpart with LP duality.
4. Add CVaR to the Farmer problem (Lab 08 Ex. 3) and plot expected profit against CVaR_{0.9}.
5. Show that the Gaussian chance constraint becomes an SOCP.
6. Wasserstein DRO newsvendor: compare out-of-sample cost against SAA for small sample sizes.

## Mastery checklist
- [ ] I can build a two-stage model, solve it in extensive form and by Benders, and compute EVPI and VSS.
- [ ] I can derive the robust counterpart for box, ellipsoidal and budget sets.
- [ ] I know when to use SP, RO, chance constraints or DRO, and how to explain the trade-offs.
- [ ] I can attach statistical bounds to an SAA solution.
