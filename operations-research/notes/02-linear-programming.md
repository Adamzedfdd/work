# 02 — Linear Programming & Duality

LP is the workhorse of OR. It is used directly in logistics, blending and finance. It is also
the engine inside every MIP solver (LP relaxations) and many decomposition methods.

---

## 1. Forms and modeling

- **General**: `min cᵀx  s.t. Ax ≥ b, x ≥ 0` (or any mix of `≤, =, ≥` and free variables).
- **Standard form** (for simplex): `min cᵀx  s.t. Ax = b, x ≥ 0`. Convert by adding slack or
  surplus variables and splitting free variables `x = x⁺ − x⁻`.
- Classic models: product mix (Lab 01), diet, blending, transportation, assignment, multi-period
  production with inventory, cutting stock (LP relaxation), staff scheduling.
- **Linearizable nonlinearities**: `min max_i (aᵢᵀx)` becomes epigraph `t ≥ aᵢᵀx`. `|x|` becomes `x = x⁺ − x⁻`.
  Linear-fractional objectives use the Charnes–Cooper transform. See Ch. 12.

## 2. Geometry: the Fundamental Theorem

- The feasible region `P = {x : Ax = b, x ≥ 0}` is a **polyhedron**.
- A **basic feasible solution (BFS)**: choose `m` linearly independent columns `B`, set
  `x_B = B⁻¹b ≥ 0` and `x_N = 0`.
- **BFS ⇔ vertex (extreme point)** of `P`.
- **Fundamental theorem of LP**: if an LP has an optimal solution and `P` has a vertex, then some
  vertex is optimal. So "search the vertices" is enough, and that is the simplex method.
- **Degeneracy**: some basic variable is 0. Many bases describe the same vertex, which allows cycling.
  Bland's rule (Lab 01) or lexicographic rules prevent it.

## 3. The simplex method

With basis `B`, write `x_B = B⁻¹b − B⁻¹N x_N`. The **reduced cost** of nonbasic `j` is
`c̄ⱼ = cⱼ − c_Bᵀ B⁻¹ Aⱼ`.
1. **Optimality**: if every `c̄ⱼ ≥ 0` (for a min problem), stop.
2. **Pricing**: choose an entering `j` with `c̄ⱼ < 0`. Options are Dantzig's rule, steepest edge (the
   best in practice) and Bland's rule.
3. **Ratio test**: `d = B⁻¹Aⱼ`. If `d ≤ 0`, the LP is **unbounded**. Otherwise the leaving row is
   `argmin {x_Bᵢ/dᵢ : dᵢ > 0}`.
4. **Pivot**: update the basis. In real codes you never form `B⁻¹`. Use an LU factorization with
   Forrest–Tomlin updates.

**Phase I / Big-M**: to find an initial BFS, add artificial variables and minimize their sum.
A positive optimum means the problem is **infeasible**.

**Dual simplex**: keep the reduced costs dual-feasible and drive primal feasibility. This is
*the* default in MIP solvers, because after adding a cut or a branching bound the old basis stays
dual feasible, so it **warm-starts** perfectly.

**Revised simplex** and **bounded-variable simplex** handle `l ≤ x ≤ u` implicitly. Every
industrial solver uses them.

## 4. Duality: the most important idea in optimization

| Primal (min) | Dual (max) |
|---|---|
| `min cᵀx` | `max bᵀy` |
| constraint `aᵢᵀx ≥ bᵢ` | `yᵢ ≥ 0` |
| constraint `aᵢᵀx ≤ bᵢ` | `yᵢ ≤ 0` |
| constraint `aᵢᵀx = bᵢ` | `yᵢ` free |
| variable `xⱼ ≥ 0` | constraint `Aⱼᵀy ≤ cⱼ` |
| variable `xⱼ` free | constraint `Aⱼᵀy = cⱼ` |

Mnemonic (SOB): **S**ensible ↔ **O**dd ↔ **B**izarre. For a min problem, `≥` constraints are sensible and give `y ≥ 0`.

- **Weak duality**: any primal-feasible `x` and dual-feasible `y` satisfy `bᵀy ≤ cᵀx`. *Proof:*
  `bᵀy ≤ (Ax)ᵀy = xᵀ(Aᵀy) ≤ xᵀc`.
- **Strong duality**: if either side has a finite optimum, both do and they are equal. This follows from Farkas.
- **Complementary slackness**: `yᵢ(aᵢᵀx − bᵢ) = 0` and `xⱼ(cⱼ − Aⱼᵀy) = 0`. Lab 01 verifies this numerically.
- Possible outcomes: both optimal / one unbounded and the other infeasible / both infeasible.

**Economic interpretation.** `yᵢ` is the **shadow price**: the marginal value of one more unit of resource `i`
(Lab 01: one more machining hour is worth 5.91). A reduced cost `c̄ⱼ` is how much product `j`'s profit
must improve before it is worth making.

## 5. Sensitivity and parametric analysis

- **RHS ranging**: the basis `B` stays optimal while `B⁻¹(b + Δeᵢ) ≥ 0`. Inside that range the objective
  changes by `yᵢΔ`, linearly.
- **Cost ranging**: `B` stays optimal while every reduced cost keeps its sign.
- The optimal value as a function of `b` is **piecewise linear and convex** (for a min problem). As a
  function of `c` it is **piecewise linear and concave**.
- Warning: when the solution is degenerate, shadow prices are not unique (left and right derivatives differ).

## 6. Interior-point methods (IPMs)

- Replace `x ≥ 0` with a barrier `−μ Σ log xⱼ`. The minimizers trace the **central path** as `μ → 0`.
- Primal-dual IPM: apply Newton to the perturbed KKT system
  `Ax = b, Aᵀy + s = c, XSe = μe`. Each iteration solves `(A D Aᵀ) Δy = r` with `D = XS⁻¹`, by
  sparse Cholesky.
- Mehrotra predictor-corrector converges in about 20–60 iterations regardless of size. It has
  polynomial complexity `O(√n log(1/ε))` iterations.
- **Crossover** recovers a vertex (basic) solution from the IPM's interior solution.
- **Rule of thumb**: IPM (barrier) wins on large, sparse, well-structured LPs. Dual simplex wins
  on re-solves and warm starts. **First-order PDLP** wins on huge LPs and GPUs (Ch. 13).

## 7. Special structures

- **Transportation/assignment**: the constraint matrix is totally unimodular, so the LP gives integer solutions (Ch. 05).
- **Dantzig–Wolfe decomposition / column generation**: when the constraints are "linking + block-diagonal",
  or the variables are exponential in number (cutting stock patterns, crew pairings). The pricing problem
  finds a column with negative reduced cost.
- **Benders decomposition**: fix the complicating variables and generate optimality and feasibility cuts from
  the subproblem duals. It is the basis of the L-shaped method (Ch. 09).
- **Lagrangian relaxation**: dualize the hard constraints and solve by subgradient or bundle methods.

## 8. Practical solver craft

- **Scaling** matters: coefficients spanning 1e-3 to 1e6 cause numerical trouble. Change units.
- **Presolve** removes redundant rows and fixes variables. It often shrinks a model by 50%.
- **Infeasible?** Compute an **IIS** (Irreducible Infeasible Subsystem) or add elastic or slack variables with penalties.
- **Unbounded?** A missing constraint, or a sign error in the objective.
- Read the log: primal and dual bounds, iterations, condition-number warnings.

## Exercises

1. Write the dual of the transportation problem and interpret the dual variables as prices at supply and demand nodes.
2. Derive the Klee–Minty cube for `n = 3` and count the Dantzig-rule pivots.
3. Show that if the primal has a nondegenerate optimal BFS then the dual optimum is unique.
4. Lab 01, Ex. 4: implement Phase I. Test it on `x₁ + x₂ ≥ 2, x₁ ≤ 1`.
5. Prove the optimal value `z(b)` of `min{cᵀx : Ax = b, x ≥ 0}` is convex in `b`. *(Hint: it is a max over dual vertices.)*
6. Model a 4-period production plan with backorders and solve it with HiGHS. Then do RHS ranging on period-2 capacity.

## Mastery checklist
- [ ] I can write the dual of any LP in under a minute.
- [ ] I can explain a reduced cost and a shadow price to a non-technical manager.
- [ ] I can say when to choose primal simplex, dual simplex, barrier or PDLP.
- [ ] I can find and explain the cause of an infeasible model.
