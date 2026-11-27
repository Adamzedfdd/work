# Operations Research & Applied Mathematics: A Path to Mastery

This is a self-contained curriculum, from foundations to research frontier. It has
**12 chapters** of dense notes and **10 runnable labs**. Every lab checks its own answers
against a production solver or a known textbook result.

> **What OR is.** Operations Research is the science of making the best decisions under
> constraints and uncertainty. It has three layers. **Models** write a messy real situation
> as mathematics. **Algorithms** solve those models at scale. **Insight** turns the answers
> into decisions people trust. Applied mathematics supplies the toolbox: linear algebra,
> analysis, probability, numerical methods and differential equations.

---

## How to use this repository

| Step | Do this |
|------|---------|
| 1 | Read a chapter in `notes/` actively, with pen and paper. Re-derive every boxed result. |
| 2 | Run the matching lab in `labs/`, then **break it**: change data, remove constraints, time it. |
| 3 | Do the chapter's exercises. Do not move on until you can pass its *mastery checklist*. |
| 4 | Every 4–6 weeks, finish one **capstone project** (see below) on real data. |

```bash
cd labs
pip install -r requirements.txt
./run_all.sh          # every lab prints "Lab NN OK" when its assertions pass
```

## Advanced labs (`advanced/`): research-grade algorithms, each with a certificate

| Lab | Algorithm | Certificate checked |
|-----|-----------|---------------------|
| `adv01` | **Column generation** (Gilmore–Gomory cutting stock) | Integer solution 527 = ⌈LP bound⌉ → proven optimal |
| `adv02` | **L-shaped / Benders decomposition** (Farmer problem) | Upper and lower bounds meet at 108,390 in 11 iterations |
| `adv03` | **Lagrangian relaxation + subgradient** (generalized assignment) | Lagrangian bound 570 > LP bound 551.4, and equals the heuristic → optimal |
| `adv04` | **Mehrotra predictor–corrector interior point** (LP) | Matches HiGHS to 1e-9. Iterations stay at 10–15 as size grows 12× |
| `adv05` | **CP-SAT job-shop** vs big-M MIP (ft06) | Known optimum 55 proven |

Run them with `advanced/run_all.sh`. Exercise: try `ft10` (10×10, optimum 930) and watch the big-M MIP struggle while CP-SAT copes.

A project skill at `.claude/skills/operations-research/SKILL.md` makes every Claude session in this repo follow
an expert OR workflow: classify the problem, formulate it strongly, verify with a certificate, and explain the result.

## The map

```
                        ┌──────────────────────────────────────────┐
                        │ 01 Mathematical foundations              │
                        │ (linear algebra, analysis, probability,  │
                        │  proofs, complexity)                     │
                        └──────────────┬───────────────────────────┘
          ┌────────────────────────────┼──────────────────────────────┐
          ▼                            ▼                              ▼
 DETERMINISTIC OPTIMIZATION   STOCHASTIC MODELS              APPLIED MATH / NUMERICS
 02 Linear programming        06 Probability, Markov         11 Numerical analysis,
 03 Integer programming          chains, queueing               ODE/PDE, numerical LA
 04 Nonlinear & convex        07 Inventory, supply chain,
 05 Networks, combinatorial      revenue management
    & metaheuristics          10 Simulation
          └──────────────┬─────────────┘
                         ▼
          DECISIONS UNDER UNCERTAINTY & OVER TIME
          08 Dynamic programming, MDPs, RL
          09 Stochastic / robust / distributionally robust optimization
                         ▼
          12 Modeling cookbook  ──►  13 Frontier (2024–2026)  ──►  14 Resources & career
```

| # | Chapter | Lab |
|---|---------|-----|
| 01 | [Mathematical foundations](notes/01-mathematical-foundations.md) | lab10 (part A) |
| 02 | [Linear programming & duality](notes/02-linear-programming.md) | lab01, lab04 |
| 03 | [Integer & combinatorial programming](notes/03-integer-programming.md) | lab02, lab03 |
| 04 | [Nonlinear & convex optimization](notes/04-nonlinear-convex-optimization.md) | lab09 |
| 05 | [Networks, combinatorial optimization & metaheuristics](notes/05-networks-combinatorial-heuristics.md) | lab03, lab04 |
| 06 | [Probability, stochastic processes & queueing](notes/06-stochastic-processes-queueing.md) | lab05 |
| 07 | [Inventory, supply chain & revenue management](notes/07-inventory-supply-chain-revenue.md) | lab06 |
| 08 | [Dynamic programming, MDPs & reinforcement learning](notes/08-dynamic-programming-mdp-rl.md) | lab07 |
| 09 | [Optimization under uncertainty](notes/09-optimization-under-uncertainty.md) | lab08 |
| 10 | [Simulation](notes/10-simulation.md) | lab05, lab06 |
| 11 | [Applied mathematics & numerical methods](notes/11-applied-math-numerical-methods.md) | lab10 |
| 12 | [Modeling cookbook: formulation tricks](notes/12-modeling-cookbook.md) | all |
| 13 | [The frontier, 2024–2026](notes/13-frontier-2026.md) | — |
| 14 | [Books, courses, software, journals, career](notes/14-resources-and-career.md) | — |

---

## A 12-month plan (about 10–12 hours per week)

| Months | Focus | Milestone you must hit |
|--------|-------|------------------------|
| **1** | Ch 01: linear algebra (rank, projections, eigen/SVD), real analysis (compactness, continuity), probability (conditioning, LLN/CLT) | Prove that a continuous function on a compact set attains its minimum. Do an SVD by hand for a 2×2 matrix. |
| **2** | Ch 02: LP geometry, simplex, duality, sensitivity | Write the dual of any LP without notes. Lab 01, plus Phase I. |
| **3** | Ch 03 + 12: MIP modeling, B&B, cuts, Benders/column generation | Model 20 classic problems (cookbook). Lab 02 & 03 exercises. |
| **4** | Ch 05: graphs, flows, matching, TU, approximation algorithms, metaheuristics | Prove max-flow/min-cut via LP duality. Build a VRP heuristic. |
| **5** | Ch 04: convexity, KKT, Lagrangian duality, first-order methods, interior point | Derive KKT for a QP. Implement a primal-dual IPM (Lab 09, Ex. 3). |
| **6** | **Capstone 1**: a real scheduling or routing problem end-to-end | Write-up with model, solver, sensitivity and recommendations. |
| **7** | Ch 06: Markov chains, Poisson processes, queueing (M/M/c, M/G/1, networks) | Derive Pollaczek–Khinchine. Lab 05 exercises. |
| **8** | Ch 07 + 10: inventory, newsvendor, (s,S), revenue management; simulation & variance reduction | Simulation-optimize an inventory system with common random numbers. |
| **9** | Ch 08: DP, MDPs, approximate DP, RL basics | Solve an MDP 3 ways (VI/PI/LP). Implement fitted Q-iteration. |
| **10** | Ch 09: two-stage SP, L-shaped/Benders, SAA, robust & DRO, chance constraints | Lab 08 + L-shaped method. Robust counterpart of a budgeted LP. |
| **11** | Ch 11: numerical LA, ODE/PDE, stability, FFT, optimization-meets-numerics | Lab 10 + derive the von Neumann stability condition. |
| **12** | Ch 13: frontier + **Capstone 2** (research-grade) | Reproduce one recent paper's main table. |

**After the first year**, specialize. Pick one or two of: integer programming theory (polyhedral
combinatorics), stochastic optimization, queueing and applied probability, convex optimization
and ML, revenue management and pricing, supply chain, energy systems, healthcare OR, or
optimization software engineering.

## What "mastery" means: the five levels

1. **Literate.** You can read a model and say what it does. You know LP, MIP and queue basics.
2. **Practitioner.** You can model a business problem, choose a solver, debug infeasibility and explain duals.
3. **Expert.** You know *why* things work. You can prove duality and TU results, choose between
   decompositions, tighten formulations and design custom algorithms such as branch-and-price.
4. **Researcher.** You can find open problems, prove new bounds or complexity results,
   and publish in *Operations Research*, *Math Programming* or *Management Science*.
5. **Leader.** You turn ambiguous organisational problems into decision systems that
   actually run in production. Franz Edelman Award-style impact.

Most people stall between levels 2 and 3. **The cure is proofs plus implementations.** Never
accept a theorem you have not re-derived. Never trust an algorithm you have not coded at least once.

## Capstone project ideas

1. **Nurse or employee rostering** (MIP): coverage, rest rules and preferences. Compare a
   monolithic MIP with a column-generation approach.
2. **Vehicle routing with time windows** on real coordinates (OpenStreetMap): an ALNS heuristic
   versus OR-Tools, with a reported gap against a lower bound.
3. **Call-centre staffing**: Erlang-C plus simulation, then a shift-scheduling MIP. Present it as a
   two-stage stochastic program.
4. **Portfolio optimization**: mean-variance, then CVaR, then a robust model. Backtest it out of sample.
5. **Energy unit commitment**: an MIP with ramping and min-up/down constraints, plus scenario wind.
6. **Hospital bed capacity**: a queueing network, simulation and an optimal allocation.
7. **Dynamic pricing**: a revenue-management DP versus a bandit learning approach.
