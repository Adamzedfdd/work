# 11 — Applied Mathematics & Numerical Methods

Applied mathematics is the craft of building mathematical models of real phenomena, analysing them and computing with them
*reliably*. For OR, the most important pieces are numerical linear algebra (inside every solver), differential equations
(dynamics, control, epidemics, finance) and approximation theory.

---

## 1. Floating point and error analysis
- IEEE 754 double precision: machine epsilon `ε ≈ 2.2 × 10⁻¹⁶`. Roundoff, overflow, underflow.
- **Catastrophic cancellation**: subtracting nearly equal numbers. Rewrite the formula, e.g. `√(x+1) − √x = 1/(√(x+1) + √x)`.
- **Conditioning** is a property of the problem: relative output error / relative input error. For `Ax = b`, `κ(A) = ‖A‖‖A⁻¹‖`.
  You lose about `log₁₀ κ` digits.
- **Stability** is a property of the algorithm. Backward stability means the computed answer is the exact answer to a nearby
  problem. Gaussian elimination with partial pivoting is backward stable in practice. **Never invert a matrix explicitly**: solve instead.
- Lab 10A: κ(A) = 1.2e8, but κ(AᵀA) = 1.4e16. The normal equations lose all their accuracy, while QR keeps 8 digits.

## 2. Numerical linear algebra
- Direct methods: LU (general), **Cholesky** (SPD, half the cost), QR (least squares), SVD (rank-deficient problems, the most robust).
- **Sparse matrices**: fill-in, orderings that reduce it (AMD, nested dissection). Sparse Cholesky is the core of every interior-point solver.
- **Iterative methods** for huge systems: Jacobi and Gauss–Seidel (classical), **conjugate gradient** (SPD; converges in about
  `O(√κ)` iterations), GMRES (general), preconditioning (incomplete Cholesky/LU, multigrid).
- Eigenvalues: the power method (PageRank), QR algorithm, Lanczos/Arnoldi for large sparse matrices.
- Randomized numerical linear algebra: randomized SVD and sketching.

## 3. Nonlinear equations
| Method | Order | Notes |
|---|---|---|
| Bisection | linear (1 bit per step) | Guaranteed given a sign change. Lab 10B: 47 iterations |
| Fixed point `x = g(x)` | linear if `|g'| < 1` | The Banach contraction theorem again |
| Secant | ≈ 1.618 | No derivative needed. Lab 10B: 7 iterations |
| **Newton** | 2 | Digits double per step near the root. Lab 10B: 6 iterations |
| Newton for systems | 2 | Solve `J(x)Δx = −F(x)`. Quasi-Newton (Broyden) avoids the Jacobian |

Globalize with line search or trust regions. Brent's method combines bisection's safety with secant speed (`scipy.optimize.brentq`).

## 4. Interpolation, approximation and integration
- Polynomial interpolation. The **Runge phenomenon** with equispaced points; use Chebyshev nodes. Splines (cubic, B-splines).
- Least-squares approximation, orthogonal polynomials, **Fourier series and the FFT** (`O(n log n)`), wavelets.
- Quadrature: trapezoid, Simpson, **Gaussian quadrature** (exact for degree 2n − 1), adaptive quadrature, Monte Carlo in high dimension.
- Automatic differentiation (forward and reverse mode) is what makes modern gradient-based optimization possible (JAX, PyTorch).

## 5. Ordinary differential equations
- Existence and uniqueness (Picard–Lindelöf, needs a Lipschitz right-hand side). Equilibria and **linear stability**
  (Jacobian eigenvalues), phase portraits, Lyapunov functions.
- Methods: forward Euler (order 1), RK4 (order 4), adaptive RK45 (Dormand–Prince, `scipy.integrate.solve_ivp`).
  Lab 10C measures orders 1.01 and 3.99 empirically on the SIR model.
- **Stiffness** (widely separated time scales): explicit methods need tiny steps. Use implicit methods (backward Euler, BDF, Radau).
- Modelling classics: SIR/SEIR epidemics (R₀ = β/γ), Lotka–Volterra predator–prey, logistic growth, Lanchester combat models
  (OR's own history), compartmental pharmacokinetics.

## 6. Partial differential equations
- Classification: elliptic (Laplace/Poisson, steady state), parabolic (heat/diffusion), hyperbolic (wave/transport).
- **Finite differences**. **Von Neumann stability analysis**: FTCS for the heat equation needs `r = Δt/Δx² ≤ ½`.
  Lab 10D shows r = 0.6 blowing up to 10⁵⁴. **Crank–Nicolson** is unconditionally stable and second order (Lab 10D with r = 12.5).
- **Lax equivalence theorem**: for a consistent linear scheme, stability ⇔ convergence.
- Finite elements (weak forms, Galerkin; FEniCS) and finite volumes (conservation laws, CFD).
- OR connections: **Black–Scholes** is a heat equation after a change of variables, **HJB** equations come from optimal control
  (Ch. 08), and mean-field games, traffic flow (LWR model) and diffusion approximations of queues all lead to PDEs.

## 7. Mathematical modelling methodology
1. Define the question and the decision. 2. Make explicit assumptions. 3. Nondimensionalize (find the dimensionless groups
that matter). 4. Analyse limiting cases and asymptotics (perturbation methods, scaling). 5. Compute. 6. **Validate** against
data. 7. Run sensitivity analysis. 8. Communicate the result and its limits.
*"All models are wrong, but some are useful."* (George Box)

## 8. Statistics and learning (the applied-math overlap with data science)
Regression (OLS, GLMs fitted by IRLS, which is Newton's method), regularization, maximum likelihood, the bootstrap,
Bayesian inference (MCMC), time series (ARIMA, exponential smoothing for forecasting demand), Gaussian processes, and
neural networks as function approximators. Forecasting accuracy (MAPE, MASE, pinball loss) feeds directly into inventory decisions.

## Exercises
1. Lab 10 Ex. 1: plot the log error against log h for Euler and RK4, and read off the slopes.
2. Derive the FTCS amplification factor `G = 1 − 4r sin²(kΔx/2)` and show `|G| ≤ 1 ⇔ r ≤ ½`.
3. Solve a stiff ODE (Robertson's chemical kinetics) with RK45 and with BDF, and compare the step counts.
4. Implement conjugate gradient and test it on a 2D Poisson matrix with and without a Jacobi preconditioner.
5. Fit the SIR model's β and γ to synthetic noisy data by nonlinear least squares, and give parameter CIs by bootstrap.
6. Transform Black–Scholes into the heat equation and price a call with Crank–Nicolson.

## Mastery checklist
- [ ] I can tell an ill-conditioned problem from an unstable algorithm.
- [ ] I can choose and justify a linear solver, ODE integrator or PDE scheme.
- [ ] I can measure convergence order empirically and do a von Neumann stability analysis.
- [ ] I can build, nondimensionalize, validate and communicate a mathematical model.
