# 01 — Mathematical Foundations

Everything later rests on four pillars: **linear algebra**, **analysis**, **probability** and
**algorithms/complexity**. Each section below lists *what you must know cold* and *why OR needs it*.

---

## 1. Linear algebra (the language of LP, IPMs and statistics)

**Must know**
- The four fundamental subspaces of `A ∈ ℝ^{m×n}`: column space, null space, row space and left null
  space. Rank–nullity: `rank(A) + dim N(A) = n`.
- **Solvability** of `Ax = b`: a solution exists iff `b ∈ col(A)`. The solution is unique iff `N(A) = {0}`.
- **Projections**: `P = A(AᵀA)⁻¹Aᵀ`. Least squares `min ‖Ax − b‖²` gives `AᵀAx = Aᵀb`
  (but solve it with QR; see Lab 10A).
- **Eigen-decomposition** of symmetric matrices: `Q = UΛUᵀ` with real eigenvalues and orthonormal
  eigenvectors. **Positive (semi)definite** means `xᵀQx ≥ 0`, equivalently all eigenvalues are ≥ 0.
  This is *the* test for convexity of quadratics.
- **SVD**: `A = UΣVᵀ`. It gives rank, the pseudo-inverse, low-rank approximation (Eckart–Young)
  and the condition number `κ = σ_max/σ_min`.
- **Factorizations** and where they are used: LU (simplex basis updates), Cholesky (IPM normal
  equations `ADAᵀ`), QR (least squares), sparse LDLᵀ.
- **Norms** and dual norms: `‖·‖₁ ↔ ‖·‖∞` and `‖·‖₂ ↔ ‖·‖₂`. Dual norms appear in robust optimization.

**Why OR needs it.** A basic feasible solution of an LP *is* a choice of `m` linearly independent
columns. Interior-point methods are a long sequence of linear solves. Sensitivity analysis is
matrix calculus on `B⁻¹`.

## 2. Real analysis and convex geometry

**Must know**
- Sequences, limits, `lim sup`/`lim inf`, Cauchy sequences, completeness of ℝⁿ.
- Open, closed and **compact** sets (Heine–Borel: closed and bounded in ℝⁿ).
- **Weierstrass theorem**: a continuous `f` on a non-empty compact set attains its min and max.
  This is the first thing to check about any model: *does an optimum even exist?*
- Differentiability, gradient and Hessian. Taylor's theorem with remainder (the basis of every
  convergence proof). Lipschitz continuity of gradients (the "L-smooth" assumption).
- **Convex sets**: polyhedra `{x : Ax ≤ b}`, cones, extreme points. **Separating hyperplane theorem**,
  from which Farkas' lemma follows, and from that LP duality.
- **Convex functions**: the epigraph is convex; `f(y) ≥ f(x) + ∇f(x)ᵀ(y − x)`; `∇²f ⪰ 0`.
- Carathéodory's theorem, and Minkowski–Weyl (a polyhedron = convex hull of points + cone of rays).

**Key proof to master: Farkas' lemma.** Exactly one of these systems has a solution:
`(I) Ax = b, x ≥ 0`, or `(II) Aᵀy ≥ 0, bᵀy < 0`.
*Proof sketch:* the cone `C = {Ax : x ≥ 0}` is closed and convex. If `b ∉ C`, separate `b` from `C`
with a hyperplane. Its normal vector `y` satisfies (II). Everything in Chapter 02 flows from this.

## 3. Probability (the language of uncertainty)

**Must know**
- Probability spaces, random variables, expectation (linearity!), variance, covariance.
- Conditional probability and expectation. **Tower property** `E[E[X|Y]] = E[X]`.
  Law of total variance.
- Distributions and the stories behind them:
  - Bernoulli/binomial: counts of successes.
  - **Geometric**: a memoryless discrete waiting time.
  - **Poisson**: counts of rare events. It is the limit of the binomial.
  - **Exponential**: a memoryless continuous waiting time. It is the basis of Markovian queues.
  - Normal (CLT), gamma/Erlang (sums of exponentials), lognormal (multiplicative effects),
    Weibull (reliability).
- Inequalities: Markov, Chebyshev, Jensen (`f` convex ⇒ `f(E X) ≤ E f(X)`. It is why the
  "mean-value model" in Lab 08 is biased), Hoeffding/Chernoff (sample-size bounds for SAA).
- Limit theorems: LLN (why Monte Carlo works) and CLT (why simulation confidence intervals work).
- Generating functions (moment, probability). Laplace transforms appear in queueing.

## 4. Algorithms and computational complexity

**Must know**
- Big-O. Graph search (BFS/DFS). Sorting. Heaps. Dynamic programming.
- **P, NP, NP-complete, NP-hard.** Reductions. Classic NP-hard problems: TSP, knapsack (weakly),
  set cover, graph colouring, bin packing (strongly), 3-SAT.
- **Pseudo-polynomial** versus **strongly NP-hard**. Knapsack has an `O(nW)` DP (Lab 02). Bin packing does not.
- LP is in **P**: the ellipsoid method (Khachiyan 1979) and interior-point methods (Karmarkar 1984).
  Simplex is exponential in the worst case (Klee–Minty) but excellent in practice, as smoothed
  analysis explains (Spielman–Teng 2004).
- Approximation ratios. Inapproximability. PTAS/FPTAS (knapsack has an FPTAS).

## 5. Proof techniques you will use constantly

| Technique | Typical OR use |
|-----------|----------------|
| Exchange argument | Greedy optimality (e.g. Smith's rule, matroids) |
| Duality / certificates | Proving a solution is optimal (a lower bound equals an upper bound) |
| Potential function | Convergence of algorithms, amortized analysis |
| Induction on stages | Dynamic programming correctness, (s,S) optimality |
| Contraction mapping (Banach) | Value iteration convergence |
| Coupling / sample paths | Queueing monotonicity, stochastic comparisons |
| Polyhedral arguments | Integrality (TU), facet proofs |

## Exercises

1. Show that the set of optimal solutions of an LP is a face of the feasible polyhedron.
2. Prove `Q ⪰ 0` ⇔ `f(x) = xᵀQx` is convex.
3. Prove that if `X ~ Exp(λ)` then `P(X > s + t | X > s) = P(X > t)`. Show that the exponential is the *only*
   continuous distribution with this property.
4. Use Hoeffding to bound how many samples `N` make a sample mean of `[0,1]` variables accurate to ±0.01
   with 99% confidence.
5. Reduce Hamiltonian cycle to TSP to show that TSP is NP-hard.
6. Lab 10A: explain why `κ(AᵀA) = κ(A)²` and what that does to digits of accuracy.

## Mastery checklist
- [ ] I can state and prove Farkas' lemma from the separating hyperplane theorem.
- [ ] I can test convexity of a function of several variables.
- [ ] I can compute conditional expectations and use the tower property fluently.
- [ ] I can explain the difference between weakly and strongly NP-hard with examples.
