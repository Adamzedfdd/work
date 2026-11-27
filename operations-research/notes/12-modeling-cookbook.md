# 12 — The Modeling Cookbook: Formulation Tricks

Practitioners are separated from experts by their **formulation skill**. Memorize these patterns.
Notation: `x` continuous, `y, z ∈ {0, 1}` binary, `M` the *smallest valid* upper bound.

---

## 1. Logic with binaries

| Logic | Linear formulation |
|---|---|
| At most / exactly / at least k of n | `Σ yᵢ ≤ k`, `= k`, `≥ k` |
| If `y₁` then `y₂` | `y₁ ≤ y₂` |
| `y₁` XOR `y₂` | `y₁ + y₂ = 1` |
| `z = y₁ AND y₂` | `z ≤ y₁, z ≤ y₂, z ≥ y₁ + y₂ − 1` |
| `z = y₁ OR y₂` | `z ≥ y₁, z ≥ y₂, z ≤ y₁ + y₂` |
| `x > 0` only if `y = 1` (fixed charge) | `0 ≤ x ≤ M y`. Cost term `f·y + c·x` |
| Semi-continuous: `x = 0` or `l ≤ x ≤ u` | `l y ≤ x ≤ u y` |
| Either `aᵀx ≤ b₁` or `dᵀx ≤ b₂` (disjunction) | `aᵀx ≤ b₁ + M₁ z`, `dᵀx ≤ b₂ + M₂(1 − z)` |
| If `y = 1` then `aᵀx ≤ b` | `aᵀx ≤ b + M(1 − y)` (or use the solver's indicator constraint) |

## 2. Nonlinear terms that can be linearized
- **Product of binaries** `w = y₁y₂`: use the AND above.
- **Binary × bounded continuous** `w = y·x` with `0 ≤ x ≤ U`: `w ≤ Uy, w ≤ x, w ≥ x − U(1 − y), w ≥ 0`. This is exact.
- **Continuous × continuous** `w = xy`: McCormick envelopes, which are a relaxation only. Make it exact with spatial branching, or
  discretize one variable with binaries.
- **Absolute value** in a minimized objective: `t ≥ x, t ≥ −x`, minimize `t`.
- **Minimax / maximin**: `min t s.t. t ≥ fᵢ(x)` for all i. Makespan is `C_max ≥ Cⱼ`.
- **Convex piecewise-linear cost** being minimized: take the max of linear pieces (an epigraph). No binaries needed.
- **Nonconvex piecewise-linear** (economies of scale): **SOS2** or the incremental / multiple-choice formulations with binaries.
- **Ratio objectives** `(cᵀx + α)/(dᵀx + β)`: Charnes–Cooper for LP, Dinkelbach iteration in general.
- **Count of distinct values / "number of nonzeros"**: binaries with linking constraints.
- **Sorting / k-th largest** sums: `sum of k largest of x` = `min kt + Σ uᵢ s.t. uᵢ ≥ xᵢ − t, u ≥ 0` (LP-representable).

## 3. Classic model templates
- **Assignment**: `Σⱼ xᵢⱼ = 1, Σᵢ xᵢⱼ = 1`. TU, so solve it as an LP.
- **Transportation / transshipment**: flow conservation. TU.
- **Facility location (UFL/CFL)**: `Σᵢ xᵢⱼ = 1`, **`xᵢⱼ ≤ yᵢ`** (strong form), and capacity `Σⱼ dⱼxᵢⱼ ≤ Cᵢyᵢ`.
- **Set covering / partitioning / packing**: `Ax ≥ 1`, `= 1`, `≤ 1`. Crew scheduling, shift scheduling, airline fleeting.
- **Lot sizing**: `I_{t−1} + x_t = d_t + I_t`, `x_t ≤ M y_t`. Strengthen with `(l, S)` inequalities or a facility-location
  reformulation (variables `x_{st}` = produced in s for period t).
- **Scheduling**
  - Time-indexed: `x_{jt} = 1` if job j starts at t. Strong LP bound, but large.
  - Disjunctive big-M: `Sⱼ ≥ Sᵢ + pᵢ − M(1 − y_{ij})`. Weak, so prefer CP-SAT interval variables.
  - Positional / sequence-based formulations.
- **Vehicle routing**: two-index flow + capacity cuts (rounded capacity), or set partitioning over routes with column generation.
- **Multi-commodity network design**: the strong linking `x_{ij}^k ≤ min(d^k, u_{ij}) y_{ij}` beats aggregated capacity.
- **Unit commitment**: on/off `u_t`, start-up `v_t` and shut-down `w_t` with `u_t − u_{t−1} = v_t − w_t`, min-up time
  `Σ_{τ=t−UT+1}^{t} v_τ ≤ u_t`, and ramping limits. This "3-binary" formulation is tight.

## 4. Strengthening a model
1. Tighten big-Ms using variable bounds, or compute them by solving small LPs.
2. **Disaggregate** constraints (facility location, network design).
3. Add **valid inequalities** you know for the structure: covers, cliques, `(l, S)`.
4. **Extended formulations**: more variables but a tighter projection (facility-location reformulation of lot sizing,
   multi-commodity flow for spanning trees).
5. **Break symmetry**: order identical resources, `y₁ ≥ y₂ ≥ …`. Or switch to a set-partitioning formulation.
6. Use **SOS1/SOS2 and indicator constraints** instead of hand-made big-Ms when the solver supports them.
7. **Scale units** so coefficients lie in roughly [1e-3, 1e4].

## 5. Debugging workflow
1. **Start tiny**: 3 products, 2 periods. Check against a hand-solved answer.
2. **Infeasible?** Compute an IIS (Gurobi `computeIIS`; HiGHS reports infeasibility) or add elastic slack variables with
   penalties to see *which* constraints conflict.
3. **Unbounded?** Put temporary bounds on every variable and see which one hits its bound.
4. **Wrong answer?** Fix the "expected" solution and check feasibility. If it is feasible and better, your intuition is wrong.
   If it is infeasible, your model is wrong.
5. **Slow?** Check the root gap. A large gap means a weak formulation, so strengthen it before tuning solver parameters.
6. Write models in an algebraic modeling layer (Pyomo, PuLP, JuMP, gurobipy, OR-Tools linear solver, CVXPY) and keep the
   **data separate from the model**.

## 6. Twenty problems to model (do all of them)
1. Diet problem. 2. Blending (oil refinery). 3. Multi-period production with backorders. 4. Transportation with fixed charges.
5. Staff shift scheduling (cyclic 5-days-on). 6. Sudoku. 7. N-queens. 8. Graph colouring. 9. Bin packing.
10. Cutting stock (column generation). 11. CFL with single sourcing. 12. p-median. 13. Max-coverage location.
14. Job shop (CP-SAT). 15. TSP (MTZ and DFJ). 16. CVRP. 17. Portfolio with cardinality constraints (MIQP).
18. Sports league scheduling. 19. Unit commitment. 20. Nurse rostering with preferences (multi-objective, weighted or lexicographic).

**Multi-objective**: weighted sum (finds only supported Pareto points), **ε-constraint** (finds all of them), lexicographic
(optimize by priority). Report the Pareto front to decision makers rather than one number.
