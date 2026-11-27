# 06 — Probability, Stochastic Processes & Queueing

Queueing theory explains why systems running near 100% utilization have exploding delays. It is the
single most useful insight for managers of call centres, hospitals, computer systems and factories.

---

## 1. Discrete-time Markov chains (DTMC)
- Markov property: `P(X_{n+1} = j | X_n = i, history) = Pᵢⱼ`. Chapman–Kolmogorov: `P^{(n)} = Pⁿ`.
- Classification: communicating classes, recurrent or transient states, period.
- An **irreducible, aperiodic, positive recurrent** chain has a unique stationary distribution `π = πP`, `Σπ = 1`,
  and `Pⁿ → 1π`. Ergodic theorem: long-run time fractions equal `π`.
- Absorbing chains: the fundamental matrix `N = (I − Q)⁻¹` gives expected visits, absorption probabilities and expected time to absorption.
- **Applications**: PageRank, credit-rating migration, machine maintenance, gambler's ruin, Markov chain Monte Carlo (Metropolis–Hastings).

## 2. Poisson process and continuous-time Markov chains (CTMC)
- **Poisson process (rate λ)**: independent and stationary increments, `N(t) ~ Poisson(λt)`, and exponential inter-arrival times.
  - Superposition of Poisson processes is Poisson. Thinning (random splitting) gives independent Poisson processes.
  - Conditional on `N(t) = n`, the arrival times are i.i.d. uniform order statistics.
  - **PASTA**: Poisson Arrivals See Time Averages.
- CTMC: a generator `Q` with rates `qᵢⱼ`. Stationary equations `πQ = 0` are the **global balance** equations: rate out = rate in.
- **Birth–death processes**: detailed balance `πₙλₙ = π_{n+1}μ_{n+1}`, which is the source of every M/M/· formula.
- Renewal theory: renewal-reward theorem (long-run average reward = E[reward per cycle] / E[cycle length]),
  and the inspection paradox.

## 3. Little's law: the universal law
`L = λW`, for *any* stable system: number in system = arrival rate × time in system. It needs no distributional
assumptions. It also holds for the queue alone (`L_q = λW_q`) and for servers (`busy servers = λ/μ`).

## 4. Core queueing models (Kendall notation A/S/c/K/N)

| Model | Key results (ρ = λ/(cμ) < 1) |
|---|---|
| **M/M/1** | `L = ρ/(1−ρ)`, `W = 1/(μ−λ)`, `P(n) = (1−ρ)ρⁿ`. **Delay blows up as ρ → 1** |
| **M/M/c** | Erlang C for `P(wait)`, `W_q = P(wait)/(cμ − λ)`. Lab 05 checks theory against simulation |
| **M/M/c/c** | Erlang B (blocking, no queue): `B(c, a) = (aᶜ/c!) / Σₖ aᵏ/k!`. Insensitive to the service distribution |
| **M/G/1** | **Pollaczek–Khinchine**: `W_q = λE[S²] / (2(1−ρ)) = ρ(1 + C_s²)/(2(1−ρ)) · E[S]` |
| **G/G/1** | Kingman's heavy-traffic approximation: `W_q ≈ (ρ/(1−ρ)) · ((C_a² + C_s²)/2) · E[S]` |
| **G/G/c** | Allen–Cunneen: `W_q ≈ W_q(M/M/c) · (C_a² + C_s²)/2` |
| **M/M/c + M** (Erlang A) | Customers abandon. A realistic call-centre model |

**The VUT equation** (Hopp & Spearman, *Factory Physics*): wait = **V**ariability × **U**tilization × **T**ime.
Kingman's formula in words. Both variability and utilization cost you waiting time.

**Square-root staffing (Halfin–Whitt regime)**: `c = a + β√a`. It balances service quality and efficiency.
Lab 05 shows that 13 agents are needed for 9 Erlangs of load at P(wait) ≤ 20%, while 10 agents means a 67% chance of waiting.

## 5. Queueing networks
- **Jackson networks** (Poisson arrivals, exponential service, Markovian routing) have a **product-form** stationary distribution.
  Each node behaves like an independent M/M/cᵢ with arrival rate given by the traffic equations `λ = γ + λP`.
- **Closed networks** (Gordon–Newell) are analysed with Mean Value Analysis (MVA).
- BCMP networks generalize product form.
- **Priority** and **scheduling**: the cμ-rule (serve the class with the highest `cᵢμᵢ`). SRPT minimizes mean response time.
  Conservation laws (Kleinrock).
- **Fluid and diffusion approximations** (heavy traffic, Brownian motion) are the research-level tools.

## 6. Reliability and maintenance
Hazard rate `h(t) = f(t)/(1 − F(t))`. IFR/DFR, the bathtub curve and Weibull lifetimes. Series and parallel systems.
Age-replacement and block-replacement policies. Optimal replacement uses the renewal-reward theorem.

## Exercises
1. Derive M/M/1 `πₙ = (1−ρ)ρⁿ` from detailed balance, then `L` and `W` via Little's law.
2. Derive the P–K formula with the mean-value approach: an arriving customer waits for the residual service plus the queue ahead.
3. Lab 05 Ex. 1: use lognormal service with CV = 2 and compare the simulation against Allen–Cunneen.
4. An ICU has 10 beds, arrivals at 2 per day and a mean stay of 4 days. Find the Erlang B blocking probability, and the beds needed for ≤ 5%.
5. Compute the stationary distribution of a three-state machine (up/degraded/down) and its long-run availability.
6. Solve a 3-station Jackson network: traffic equations, utilizations, total `W`.

## Mastery checklist
- [ ] I can apply Little's law instantly to any system.
- [ ] I can derive M/M/1 and M/M/c and explain Erlang C to a call-centre manager.
- [ ] I can explain *why* variability causes queues (P–K, Kingman).
- [ ] I know when an approximation is enough and when simulation is required.
