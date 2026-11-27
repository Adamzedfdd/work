# 13 — The Research Frontier (2024–2026)

What a top researcher in OR and applied mathematics follows right now. Vendor claims are marked as such.
Verify current versions yourself, because this field moves fast.

---

## 1. GPU and first-order methods for LP and conic optimization
- **PDLP** (primal-dual hybrid gradient for LP, with restarts, adaptive step sizes and presolve; Applegate et al., Google, 2021)
  replaces matrix factorizations with sparse matrix–vector products. It scales to problems far beyond barrier methods' memory limits
  and maps well to GPUs.
- **cuPDLP / cuPDLP.jl / cuPDLPx** (Lu & Yang and collaborators) showed GPU PDLP can be competitive with commercial solvers on
  large LPs. Since then GPU variants have appeared or been announced in HiGHS, FICO Xpress, Gurobi and COPT.
- **NVIDIA cuOpt** (open-sourced in 2025) provides GPU PDLP, a GPU barrier method, multi-GPU PDLP ("mPDLP") and VRP heuristics, and can be
  used as a backend from PuLP, JuMP and Pyomo. NVIDIA reports very large speedups on some large instances. *These are vendor
  benchmarks: benchmark on your own problem class.*
- Open questions include GPU presolve (most of presolve is still on the CPU), crossover to basic solutions, high-accuracy
  solutions with first-order methods, and GPU-friendly MIP. HPR-LP (Halpern–Peaceman–Rachford) is another strong GPU LP line.
- Survey to start from: *"An Overview of GPU-based First-Order Methods for Linear Programming and Extensions"* (arXiv 2506.02174, 2025).

## 2. Machine learning inside solvers ("learning to optimize")
- Learning **branching** decisions (imitating strong branching with graph neural networks; Gasse et al. 2019), node selection,
  cut selection, primal heuristics (neural diving), and solver configuration.
- Solvers increasingly ship tuned ML components. Bengio, Lodi & Prouvost's *"Machine learning for combinatorial optimization:
  a methodological tour d'horizon"* (EJOR 2021) is the canonical survey.
- Neural combinatorial optimization (attention models, POMO, diffusion-based solvers) for routing. The honest picture: strong
  OR heuristics such as HGS and LKH remain very hard to beat on standard benchmarks, especially at scale.

## 3. LLMs for optimization modeling and OR agents
- The goal is to turn a natural-language problem description into a correct mathematical model plus solver code
  (NL4Opt competition 2022, OptiMUS, ORLM, Chain-of-Experts, and others).
- **2026 benchmarks**: **OPT-Engine** (ICML 2026) scales the complexity of LP and MIP tasks and finds that *constraint formulation
  is the main bottleneck* for LLMs. **OR-LLM-Bench** (ICLR 2026) generates verifiable synthetic instances and finds models grasp
  high-level structure but struggle to bind large numerical data to variables. **ConstraintBench** (2026) tests direct
  constrained optimization in 10 OR domains with Gurobi-verified answers. **ORAgentBench** (2026) evaluates autonomous agents
  on end-to-end OR tasks.
- **Practical takeaway**: LLMs are useful modeling assistants and can draft and debug models, but you still need the expertise
  to verify formulations. Verification is where human mastery pays off.

## 4. Decision-focused learning and contextual optimization
Train predictors for the quality of the downstream decision rather than prediction accuracy. Methods include **SPO+**
(Elmachtoub & Grigas), differentiable optimization layers (OptNet, cvxpylayers), perturbed optimizers (Berthet et al.)
and Fenchel–Young losses. Related lines are prescriptive analytics (Bertsimas & Kallus), contextual stochastic optimization
surveys (Sadana et al.), and conformal prediction for building uncertainty sets.

## 5. Optimization theory
- Complexity of first-order methods, lower bounds, and **performance estimation problems** (PEP: computer-assisted worst-case
  proofs via SDP; Drori–Teboulle, Taylor–Hendrickx–Glineur).
- Nonconvex optimization: landscapes, saddle-point escape, implicit regularization in deep learning.
- **Integer programming theory**: fixed-parameter tractability, proximity results, the complexity of cutting planes, and
  the strength of extended formulations (extension complexity lower bounds, Fiorini et al. 2012; Rothvoss 2014).
- Algorithmic breakthroughs in graph algorithms: almost-linear-time max flow and min-cost flow (2022), improved metric TSP
  approximation (Karlin–Klein–Oveis Gharan).

## 6. Applications driving research
- **Energy transition**: capacity expansion with high renewable shares, stochastic unit commitment, battery scheduling,
  electricity market design, hydrogen supply chains.
- **AI infrastructure**: GPU cluster scheduling, LLM inference serving (batching and routing are queueing and scheduling
  problems), data-centre power and cooling optimization.
- **Supply chain resilience**: stress tests, multi-sourcing, nearshoring network redesign.
- **Healthcare**: operating-room scheduling, kidney exchange (an integer program on cycles and chains), and pandemic logistics.
- **Platforms and markets**: ride-hailing matching and pricing, online advertising auctions, two-sided markets, fair allocation.
- **Quantum optimization** (QUBO, QAOA, annealing): an active research area, but there is no convincing evidence yet of practical
  advantage over classical solvers on industrial instances. Read the claims critically.

## 7. How to keep up
- arXiv: `math.OC` (optimization and control), `cs.DS`, `cs.LG`, `stat.ML`. Optimization Online (optimization-online.org).
- Conferences: INFORMS Annual Meeting, ISMP (every 3 years), IPCO (integer programming), MSOM, EC, NeurIPS/ICML (for ML + OR),
  CPAIOR (CP + AI + OR), Winter Simulation Conference.
- Benchmarks: **Hans Mittelmann's benchmarks** (plato.asu.edu/bench.html) for independent solver comparisons,
  MIPLIB 2017, QPLIB, TSPLIB, CVRPLIB.

### Sources consulted for this chapter (Nov 2026)
- NVIDIA developer blog, cuOpt articles (GPU PDLP, barrier, mPDLP): developer.nvidia.com/blog
- arXiv 2506.02174, *An Overview of GPU-based First-Order Methods for LP and Extensions*
- arXiv 2601.19924, *OPT-Engine* (PMLR v306, ICML 2026)
- ICLR 2026, *OR-LLM-Bench*. arXiv 2602.22465 (ConstraintBench). arXiv 2606.19787 (ORAgentBench)
