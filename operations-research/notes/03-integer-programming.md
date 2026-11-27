# 03 — Integer & Mixed-Integer Programming (MIP)

MIP is where OR earns most of its money: scheduling, network design, facility location,
crew planning and unit commitment. It is NP-hard in general, yet modern solvers handle millions of
variables. The skill that matters most is **formulating strong models**.

---

## 1. Why integrality is hard, and what "strong" means

- The feasible set `X = {x ∈ ℤⁿ : Ax ≤ b}` is not convex. Its **convex hull** `conv(X)` *is* a polyhedron,
  and optimizing over it gives the integer optimum by LP. But describing it may take exponentially many inequalities.
- A formulation `P = {x : Ax ≤ b}` is **valid** if `P ∩ ℤⁿ = X`. Formulation `P₁` is **stronger** than `P₂` if `P₁ ⊂ P₂`.
- **Integrality gap** = (IP optimum − LP relaxation optimum) / IP optimum. Smaller means fewer B&B nodes.
  Lab 02 shows a 0.5% root gap.

**Canonical example: facility location.** Use `xᵢⱼ ≤ yᵢ` for every pair (strong, *disaggregated*)
rather than `Σⱼ xᵢⱼ ≤ n·yᵢ` (weak, *aggregated*). Both are valid. The strong version's LP relaxation
is often integral or close to it.

**Big-M warning:** `x ≤ M·y` with a huge `M` gives a weak relaxation and numerical trouble.
Always use the **tightest valid M**, or indicator constraints.

## 2. Branch-and-bound (B&B)

1. Solve the LP relaxation. Its value is a **dual bound** (a lower bound for min).
2. If the solution is integral, it is the **incumbent** (a primal bound). Otherwise **branch** on a
   fractional `xⱼ = f`: create children `xⱼ ≤ ⌊f⌋` and `xⱼ ≥ ⌈f⌉`.
3. **Prune** a node when it is infeasible, when its bound is no better than the incumbent, or when it is integral.
4. **Gap** = |primal − dual| / |primal|. Stop when it is 0, or when it is below a tolerance such as 0.01%.

Design choices:
- **Node selection**: best-bound (improves the dual bound) or depth-first (finds incumbents and saves memory).
  Solvers use hybrids.
- **Variable selection**: most-fractional is *bad*. **Strong branching** works well but is expensive.
  **Pseudo-cost** branching learns from history. **Reliability branching** combines the two and is the default.
- Warm-start every child with the **dual simplex**.

## 3. Cutting planes and branch-and-cut

A **valid inequality** is satisfied by every point of `X`. A **cut** is one that is violated by the current LP solution.
- **Chvátal–Gomory**: for `u ≥ 0`, `⌊uᵀA⌋x ≤ ⌊uᵀb⌋`. Every valid inequality for a pure IP
  is obtainable by finitely many CG rounds.
- **Gomory mixed-integer (GMI) cuts**: read from the optimal simplex tableau. They are hugely
  important in practice.
- **Mixed-integer rounding (MIR)**, **knapsack cover cuts** (`Σ_{j∈C} xⱼ ≤ |C| − 1` for a minimal cover
  `C`), **flow cover**, **clique cuts**, **zero-half cuts**, lift-and-project.
- **Facets**: the strongest valid inequalities, of dimension `dim(conv X) − 1`. Polyhedral combinatorics
  studies them (comb inequalities for TSP, for example).
- **Branch-and-cut** = B&B plus cuts at the nodes. **Lazy constraints** (Lab 03: TSP subtour elimination) are constraints
  that are too numerous to list, added only when violated. The separation problem for subtours is a min-cut problem.

## 4. Decomposition for large structured MIPs

| Method | Idea | Typical use |
|---|---|---|
| **Column generation / branch-and-price** | Variables = patterns/routes/schedules; price new columns via a subproblem | Cutting stock, VRP, crew pairing, rostering |
| **Benders / logic-based Benders** | Master picks integer decisions; LP or CP subproblem returns cuts | Network design, facility location, stochastic MIP |
| **Lagrangian relaxation** | Dualize coupling constraints; subgradient on multipliers | Bounds, heuristics, generalized assignment |
| **Dantzig–Wolfe reformulation** | Convexify subproblem blocks → stronger bound than LP | Problems with identical blocks (symmetry!) |

**Cutting stock (Gilmore–Gomory)**: master `min Σ_p z_p  s.t. Σ_p a_{ip} z_p ≥ dᵢ`. Pricing is a knapsack:
`max Σᵢ yᵢ aᵢ  s.t. Σᵢ wᵢ aᵢ ≤ W`. Add the pattern if its value exceeds 1.

## 5. Primal heuristics inside solvers
Rounding, diving, **feasibility pump**, **RINS** (fix variables on which the LP and the incumbent agree, then solve a sub-MIP),
local branching, and solution polishing. They matter because a good incumbent early on prunes most of the tree.

## 6. Symmetry, presolve and other practical issues
- **Symmetry** (identical machines or vehicles) makes B&B explore equivalent nodes. Fixes: symmetry-breaking constraints
  (`y₁ ≥ y₂ ≥ …`), orbital fixing, or reformulating with identical blocks aggregated (Dantzig–Wolfe).
- **Presolve**: coefficient tightening, probing, implied bounds, clique detection.
- **Performance variability**: run time can change 10× with a random seed. Benchmark across several seeds.
  MIPLIB 2017 is the standard test set.

## 7. Theory worth knowing
- **Total unimodularity (TU)**: every square submatrix has determinant in {−1, 0, 1}. Then `{x : Ax ≤ b}` is integral for any integer `b`.
  Examples are bipartite incidence matrices, network matrices and interval matrices (consecutive ones). The
  Ghouila-Houri characterization and Seymour's decomposition theorem describe TU matrices.
- **Total dual integrality (TDI)**, and Edmonds' matching polytope.
- **Lenstra (1983)**: IP is polynomial in fixed dimension.
- **Constraint programming (CP-SAT)**: often beats MIP on scheduling with logical constraints. Google OR-Tools CP-SAT
  is state of the art, using lazy clause generation with LP relaxations.

## Exercises
1. Show the disaggregated facility location LP is at least as strong as the aggregated one, and give an instance where it is strictly stronger.
2. Derive a GMI cut from a tableau row `x₁ + 0.4 s₁ − 0.3 s₂ = 2.7`.
3. Lab 02 Ex. 2: add minimal cover cuts at the root and measure the gap closed.
4. Lab 03 Ex. 1: compare the MTZ and DFJ LP bounds on 30 cities.
5. Implement column generation for cutting stock (`W = 100`, 5 item sizes) and compare the LP bound with the integer solution.
6. Model job-shop scheduling as a MIP (disjunctive big-M) and as CP-SAT interval variables, then compare.

## Mastery checklist
- [ ] Given two formulations, I can prove which is stronger.
- [ ] I can explain every column of a Gurobi/HiGHS MIP log.
- [ ] I have implemented B&B, a cutting-plane loop and column generation at least once.
- [ ] I know when to try CP-SAT instead of a MIP.
