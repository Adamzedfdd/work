---
name: operations-research
description: Expert operations research & applied mathematics workflow. Use whenever the task involves optimization (LP, MIP, convex, nonlinear, CP, scheduling, routing, network flows), stochastic modeling (queueing, inventory, Markov chains, MDPs, simulation), decisions under uncertainty (stochastic programming, robust optimization), numerical methods, or teaching any of these. Also use when the user asks to formulate, solve, debug, speed up, or explain a decision model.
---

# Operations Research: expert workflow

Work the way a senior OR scientist does. **Never present an answer without a certificate.**
The study material is in `operations-research/` (notes, labs, advanced labs). Reuse and cite it.

## 1. Intake: pin down the decision before the math
Ask, or infer and state explicitly:
- **Decisions**: what can be changed? What is continuous and what is discrete?
- **Objective(s)**: cost, profit, service level, risk. If there are several, choose weighted, ε-constraint or lexicographic, and say which.
- **Constraints**: hard rules versus soft preferences (soft ones become penalized slacks).
- **Uncertainty**: what is random, and is a distribution, scenarios or only a range available?
- **Time structure**: one-shot, multi-period, or sequential with information revealed over time.
- **Scale and latency**: instance size, and whether it must solve in milliseconds, minutes or overnight.

## 2. Classify, then choose the method
| Structure | First choice | Notes |
|---|---|---|
| Linear, continuous | LP: HiGHS (dual simplex / IPM); PDLP for huge instances | Report duals |
| Network matrix (flows, assignment, transport) | Specialized algorithm or LP | TU means integral for free |
| Discrete + linear | MIP: HiGHS/SCIP/Gurobi | **Formulation strength first** |
| Scheduling with disjunctions/sequencing | OR-Tools CP-SAT | Interval vars + NoOverlap |
| Huge column/pattern space | Column generation / branch-and-price | `advanced/adv01` |
| Complicating integer + easy LP part, scenarios | Benders / L-shaped | `advanced/adv02` |
| Coupling constraints over easy blocks | Lagrangian relaxation | `advanced/adv03` |
| Convex smooth / conic | CVXPY → Clarabel/MOSEK; IPOPT | Check KKT |
| Nonconvex continuous | Local NLP (IPOPT) plus multistart, or global (SCIP/BARON/Gurobi) | Say which kind of optimum it is |
| Sequential under uncertainty | DP/MDP exactly if small; else ADP, lookahead or RL | Benchmark RL against a policy baseline |
| Two-stage uncertainty | Stochastic program (extensive form or L-shaped), SAA | Report VSS and EVPI |
| Worst-case protection | Robust counterpart (budget/ellipsoid), DRO | Report the price of robustness |
| Queues/inventory with tractable assumptions | Closed form (Erlang C, P–K, newsvendor, EOQ) | Then validate by simulation |
| Too complex for closed form | Discrete-event simulation with CIs, CRN | Warm-up, replications |
| NP-hard and too big for exact methods | Constructive + local search / ALNS / HGS, matheuristic | **Gap against a lower bound** |

## 3. Formulate strongly (see `operations-research/notes/12-modeling-cookbook.md`)
- Use the tightest valid big-M, or indicator/SOS constraints. Disaggregate linking constraints (`x_ij ≤ y_i`).
- Break symmetry. Scale units so coefficients lie in roughly [1e-3, 1e4].
- Prefer extended or strong formulations whose LP relaxation is close to the convex hull. Check the root gap.
- Keep the data separate from the model. Build a 3-element toy instance and verify it by hand first.

## 4. Verify. This is mandatory: give at least one certificate
- **LP**: primal feasibility, dual feasibility, strong duality `cᵀx = bᵀy`, complementary slackness.
- **MIP**: the final gap (incumbent versus best bound). If the gap is not 0, say so and give it.
- **Heuristic**: a gap against an LP, Lagrangian or combinatorial lower bound, over several seeds.
- **Convex/NLP**: KKT residuals (stationarity, complementarity). For nonconvex problems, say "local optimum".
- **Stochastic/simulation**: 95% confidence intervals from independent replications. Confirm a closed form against simulation where possible.
- **Sanity**: the solution respects the constraints when checked independently, and the objective moves in the
  expected direction when a parameter changes.

## 5. Analyse and explain
- Shadow prices and reduced costs in business language ("one more machining hour is worth $5.91").
- Sensitivity, scenarios and the trade-off curve (Pareto front, cost versus service level, price of robustness).
- State assumptions and their failure modes. Give a recommendation, not just numbers.

## 6. Pitfalls to check every time
- An infeasible model: compute an IIS or add elastic slacks. Never just loosen constraints silently.
- Plugging averages into a nonlinear or stochastic model (Jensen). Compute VSS.
- Utilization near 1 in queues: delay explodes like `1/(1−ρ)`. Variability matters (Kingman).
- Simulation without warm-up, or with confidence intervals from autocorrelated within-run data.
- Claiming optimality from a heuristic, or claiming a speedup from a single run or seed (MIP performance variability).
- Trusting vendor benchmarks. Benchmark on your own instance class (Mittelmann for independent data).

## Tooling in this repo
`pip install -r operations-research/labs/requirements.txt` (numpy, scipy, highspy, pulp, networkx, ortools).
Run `operations-research/labs/run_all.sh` and `operations-research/advanced/run_all.sh` to check the environment.
