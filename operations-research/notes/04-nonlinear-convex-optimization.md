# 04 — Nonlinear & Convex Optimization

The core message (Rockafellar): *"The great watershed in optimization isn't between linearity and
nonlinearity, but convexity and nonconvexity."* For a convex problem, a local optimum is a global optimum,
duality is (usually) tight, and polynomial-time algorithms exist.

---

## 1. Optimality conditions

**Unconstrained**: first order `∇f(x*) = 0`. Second order: `∇²f(x*) ⪰ 0` is necessary and `≻ 0` is sufficient for a local min.

**Constrained**: `min f(x)  s.t. gᵢ(x) ≤ 0, hⱼ(x) = 0`. The Lagrangian is `L = f + Σ λᵢgᵢ + Σ νⱼhⱼ`.

**KKT conditions**
1. Stationarity: `∇f + Σ λᵢ∇gᵢ + Σ νⱼ∇hⱼ = 0`
2. Primal feasibility: `g ≤ 0, h = 0`
3. Dual feasibility: `λ ≥ 0`
4. Complementary slackness: `λᵢ gᵢ(x) = 0`

KKT is *necessary* at a local optimum under a **constraint qualification**: LICQ, MFCQ, or **Slater** (some strictly feasible
point exists) for convex problems. It is *sufficient* for convex problems. Lab 09 verifies KKT numerically for a QP.

## 2. Lagrangian duality

- Dual function `q(λ, ν) = inf_x L(x, λ, ν)`. It is **always concave**, even for nonconvex primal problems.
- Weak duality `q ≤ f*` always holds. The **duality gap** is `f* − q*`.
- **Strong duality** holds for convex problems under Slater's condition.
- The dual gives bounds for nonconvex and integer problems (Lagrangian relaxation, Ch. 03) and
  economic prices. **Conjugate functions** `f*(y) = sup_x (yᵀx − f(x))` give dual problems mechanically.

## 3. The convex problem hierarchy (each one includes the previous)

`LP ⊂ convex QP ⊂ SOCP ⊂ SDP ⊂ general conic / convex`

| Class | Form | Applications |
|---|---|---|
| QP | `½xᵀQx + cᵀx`, `Q ⪰ 0`, linear constraints | Portfolio (Markowitz), MPC, SVM |
| SOCP | `‖Aᵢx + bᵢ‖₂ ≤ cᵢᵀx + dᵢ` | Robust LP with ellipsoidal uncertainty, antenna design |
| SDP | `X ⪰ 0`, linear in `X` | Max-cut relaxation (Goemans–Williamson 0.878), control (LMIs), sum-of-squares |
| Exponential cone | `x ≥ y e^{z/y}` | Logistic regression, entropy, geometric programming |

**Disciplined convex programming** (CVXPY, Convex.jl) builds problems from known convex atoms, so convexity is
verified automatically and the problem is compiled to a conic solver (Clarabel, MOSEK, SCS, ECOS).

## 4. Algorithms

**First-order methods** (cheap iterations, scalable):
- Gradient descent: `O(1/k)` on L-smooth convex functions, linear rate `(1 − μ/L)^k` on strongly convex ones.
  The **condition number** `L/μ` controls speed. Lab 09 needs about 13,700 iterations on Rosenbrock's valley.
- **Nesterov acceleration**: `O(1/k²)`, which is optimal for first-order methods. Its strongly convex rate is `(1 − √(μ/L))^k`.
- **Projected and proximal gradient** (ISTA/FISTA) for constraints and nonsmooth terms like `λ‖x‖₁`.
- **Mirror descent**, **Frank–Wolfe** (projection-free and sparse iterates), **coordinate descent**.
- **ADMM**: split `min f(x) + g(z) s.t. Ax + Bz = c`. It is the basis of OSQP and SCS.
- **Stochastic gradient (SGD)**, Adam and variance reduction (SVRG, SAGA) for ML-scale sums.
- **Subgradient** methods for nonsmooth convex problems: `O(1/√k)`. Used for Lagrangian duals.

**Second-order methods** (expensive iterations, very accurate):
- **Newton**: quadratic local convergence. Lab 09 converges in 22 iterations, and the last ones double the digits.
- **Quasi-Newton**: BFGS and L-BFGS (memory O(mn)). The default for smooth unconstrained problems.
- **Trust region** methods are robust when the Hessian is indefinite.
- **Interior-point (barrier) methods**: Lab 09 Part B. Self-concordance theory (Nesterov–Nemirovski) proves
  polynomial complexity for LP, SOCP and SDP.

**Constrained nonlinear (possibly nonconvex)**: SQP (sequential quadratic programming), augmented Lagrangian
(LANCELOT, ALM), and the interior-point solver **IPOPT**, which is the open-source workhorse.

**Global nonconvex optimization**: spatial branch-and-bound with convex relaxations (McCormick envelopes for
bilinear terms `w = xy`). Solvers include BARON, SCIP, Gurobi (nonconvex MIQCP) and Couenne.

## 5. Line search and globalization
Armijo sufficient decrease `f(x + αd) ≤ f(x) + c₁α∇fᵀd`. Wolfe conditions add a curvature condition, which guarantees
BFGS updates stay positive definite. Backtracking is implemented in Lab 09.

## 6. Where convex optimization meets ML and OR
- Regularized regression (lasso, ridge, elastic net), logistic regression, SVM. These are all convex.
- **Optimal transport** (an LP; entropic regularization gives Sinkhorn).
- **Model predictive control**: repeated QPs in real time.
- **Decision-focused learning / predict-then-optimize**: train ML models for downstream decision quality,
  differentiating through argmin layers (cvxpylayers, OptNet). See Ch. 13.

## Exercises
1. Derive the dual of `min ½‖x‖² s.t. Ax = b`, and recover the least-norm solution `x = Aᵀ(AAᵀ)⁻¹b`.
2. Show that `max_i aᵢᵀx` and `‖x‖` are convex but nonsmooth, and write the subdifferential of `‖x‖₁`.
3. Lab 09 Ex. 1: add Nesterov momentum, then plot iterations against condition number for quadratics `diag(1, κ)`.
4. Formulate Markowitz with a turnover constraint `‖x − x₀‖₁ ≤ τ` as a QP.
5. Write the McCormick envelope for `w = xy` with `x ∈ [0,2], y ∈ [1,3]`.
6. Implement ADMM for the lasso and compare with scikit-learn.

## Mastery checklist
- [ ] I can write KKT conditions for any smooth problem and solve small ones by hand.
- [ ] I can recognize whether a problem is an LP, QP, SOCP, SDP or nonconvex, and choose a solver.
- [ ] I know the convergence rates of GD, AGD, Newton and SGD, and the assumptions behind them.
- [ ] I can implement a barrier method and read the `m/t` duality-gap certificate.
