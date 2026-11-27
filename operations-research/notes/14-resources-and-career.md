# 14 — Resources, Software & Career

A curated list, not an exhaustive one. ★ marks the single best place to start for that topic.

---

## Books

**Foundations**
- ★ Strang, *Introduction to Linear Algebra*. Trefethen & Bau, *Numerical Linear Algebra*.
- Abbott, *Understanding Analysis*. Rudin, *Principles of Mathematical Analysis* (harder).
- ★ Blitzstein & Hwang, *Introduction to Probability* (free online). Ross, *A First Course in Probability*.
- Cormen et al. (CLRS), *Introduction to Algorithms*. Kleinberg & Tardos, *Algorithm Design*.

**OR surveys** (start here)
- ★ Hillier & Lieberman, *Introduction to Operations Research*. Winston, *Operations Research: Applications and Algorithms*.

**Linear and integer programming**
- ★ Bertsimas & Tsitsiklis, *Introduction to Linear Optimization*. Vanderbei, *Linear Programming* (free code).
- Chvátal, *Linear Programming*. Matoušek & Gärtner, *Understanding and Using Linear Programming*.
- ★ Wolsey, *Integer Programming* (2nd ed. 2020). Conforti, Cornuéjols & Zambelli, *Integer Programming* (theory).
- Nemhauser & Wolsey, *Integer and Combinatorial Optimization*. Schrijver, *Combinatorial Optimization* (encyclopaedic).
- ★ Williams, *Model Building in Mathematical Programming* (the modeling bible).

**Convex and nonlinear**
- ★ Boyd & Vandenberghe, *Convex Optimization* (free PDF + Stanford EE364a). Nocedal & Wright, *Numerical Optimization*.
- Bertsekas, *Nonlinear Programming*. Beck, *First-Order Methods in Optimization*. Nesterov, *Lectures on Convex Optimization*.

**Networks and combinatorial**
- ★ Ahuja, Magnanti & Orlin, *Network Flows*. Korte & Vygen, *Combinatorial Optimization*.
- Williamson & Shmoys, *The Design of Approximation Algorithms* (free). Gendreau & Potvin (eds.), *Handbook of Metaheuristics*.
- Toth & Vigo, *Vehicle Routing*. Pinedo, *Scheduling: Theory, Algorithms, and Systems*.

**Stochastic**
- ★ Ross, *Introduction to Probability Models*. Harchol-Balter, *Performance Modeling and Design of Computer Systems*
  (an excellent queueing book). Kulkarni, *Modeling and Analysis of Stochastic Systems*.
- ★ Puterman, *Markov Decision Processes*. Bertsekas, *Dynamic Programming and Optimal Control*.
- ★ Powell, *Reinforcement Learning and Stochastic Optimization* (2022). Sutton & Barto, *Reinforcement Learning* (free).
- ★ Birge & Louveaux, *Introduction to Stochastic Programming* (Lab 08). Shapiro, Dentcheva & Ruszczyński, *Lectures on Stochastic Programming*.
- Ben-Tal, El Ghaoui & Nemirovski, *Robust Optimization*.
- ★ Law, *Simulation Modeling and Analysis*. Asmussen & Glynn, *Stochastic Simulation*.

**Operations management and supply chain**
- ★ Hopp & Spearman, *Factory Physics*. Snyder & Shen, *Fundamentals of Supply Chain Theory*. Zipkin, *Foundations of Inventory Management*.
- Talluri & van Ryzin, *The Theory and Practice of Revenue Management*. Gallego & Topaloglu, *Revenue Management and Pricing Analytics*.

**Applied mathematics**
- ★ Strogatz, *Nonlinear Dynamics and Chaos*. LeVeque, *Finite Difference Methods for ODEs and PDEs*.
- Lin & Segel, *Mathematics Applied to Deterministic Problems in the Natural Sciences*. Bender & Orszag (asymptotics).
- Higham, *Accuracy and Stability of Numerical Algorithms*. Trefethen, *Approximation Theory and Approximation Practice*.

**Practice and judgment**
- Bertsimas, O'Hair & Pulleyblank, *The Analytics Edge*. Bixby's papers on the history of MIP solver speedups.

## Free courses
- MIT OCW: 15.053 (Optimization Methods), 6.251J (Intro to Mathematical Programming), 15.083J (Integer Programming),
  6.262 (Discrete Stochastic Processes), 18.085/18.086 (Computational Science & Engineering, Strang).
- Stanford EE364a/b (Boyd), CS261 (Roughgarden, optimization and algorithmic paradigms).
- Coursera "Discrete Optimization" (University of Melbourne, Van Hentenryck), which is very hands-on.
- Georgia Tech ISYE 6669 (Deterministic Optimization) and 6644 (Simulation), the MicroMasters in Analytics.
- Gurobi's free modeling examples and webinars. The HiGHS, OR-Tools and Pyomo documentation and examples.

## Software stack (2026)
| Purpose | Open source | Commercial |
|---|---|---|
| LP/MIP | **HiGHS** (used in Labs), SCIP, CBC, cuOpt (GPU) | Gurobi, CPLEX, FICO Xpress, COPT, MOSEK, Hexaly |
| CP / scheduling | **OR-Tools CP-SAT**, MiniZinc, Choco | CP Optimizer |
| Convex/conic | CVXPY + Clarabel/SCS/ECOS, OSQP | MOSEK |
| Nonlinear | IPOPT, Bonmin/Couenne, SCIP (MINLP) | BARON, Knitro |
| Modeling | Pyomo, PuLP, **JuMP (Julia)**, linopy, CVXPY, OR-Tools | AMPL, GAMS, gurobipy |
| Routing | OR-Tools routing, PyVRP (HGS), LKH-3, VROOM | — |
| Simulation | SimPy, Ciw, Salabim | AnyLogic, Simio, Arena |
| Numerics | NumPy/SciPy, JAX, Julia DifferentialEquations.jl, FEniCS | MATLAB |

Most commercial solvers offer **free academic licences**. Learn both Python (industry) and Julia/JuMP (research speed).

## Journals (rough order of prestige within each area)
- General OR: *Operations Research*, *Management Science*, *INFORMS Journal on Computing*, *EJOR*, *Transportation Science*.
- Math programming: *Mathematical Programming*, *SIAM Journal on Optimization*, *Mathematics of Operations Research*, *Math Programming Computation*.
- Stochastic: *Stochastic Systems*, *Queueing Systems*, *Annals of Applied Probability*.
- Applied mathematics: *SIAM Review*, *SIAM Journal on Applied Mathematics*, *SIAM Journal on Numerical Analysis*.
- Practice: *INFORMS Journal on Applied Analytics* (formerly *Interfaces*) for Edelman Award papers.

## Career paths
- **Industry OR scientist / decision scientist**: Amazon (SCOT), Google OR, UPS (ORION), airlines (Sabre, crew planning),
  energy companies and grid operators, logistics firms, consulting, and solver companies (Gurobi, NVIDIA, FICO).
  Interviews test modeling (formulate a MIP live), probability, coding (Python plus algorithms) and communication.
- **Quantitative finance**: stochastic calculus, convex optimization and simulation.
- **Academia**: PhD in OR / IEOR / applied mathematics, then postdoc and faculty positions.
- **Certifications**: INFORMS CAP (Certified Analytics Professional).

## Build a portfolio
1. A GitHub repository (this one) with clean, tested implementations.
2. Three capstone projects on real data, each with a write-up explaining the business impact.
3. A blog post or talk explaining one concept clearly, such as LP duality for managers or why queues explode.
4. Contribute to an open-source solver or modeling library (HiGHS, Pyomo, OR-Tools, PyVRP). Even documentation counts.
5. Enter competitions: ROADEF/EURO Challenge, DIMACS implementation challenges, Kaggle optimization contests (Santa).
