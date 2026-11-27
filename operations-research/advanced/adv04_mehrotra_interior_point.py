"""
Advanced 04 - Mehrotra predictor-corrector primal-dual interior-point method for LP.

Standard form: min c^T x  s.t. Ax = b, x >= 0.   Dual: max b^T y  s.t. A^T y + s = c, s >= 0.
Newton on the perturbed KKT system  r_p = Ax-b, r_d = A^T y + s - c, XSe = sigma*mu*e,
reduced to the normal equations (A D A^T) dy = rhs with D = X S^{-1}  (Cholesky in real codes).
Predictor (affine, sigma=0) -> centering sigma=(mu_aff/mu)^3 -> corrector with the second-order term.
Typically converges in 10-30 iterations independent of problem size.
"""
import numpy as np
from scipy.optimize import linprog


def step_length(v, dv):
    neg = dv < 0
    return min(1.0, np.min(-v[neg] / dv[neg])) if neg.any() else 1.0


def mehrotra(A, b, c, tol=1e-9, maxit=100):
    m, n = A.shape
    # Mehrotra's starting point heuristic
    AAT = A @ A.T
    x = A.T @ np.linalg.solve(AAT, b); y = np.linalg.solve(AAT, A @ c); s = c - A.T @ y
    dx, ds = max(-1.5 * x.min(), 0), max(-1.5 * s.min(), 0)
    x, s = x + dx, s + ds
    x += 0.5 * (x @ s) / s.sum(); s += 0.5 * (x @ s) / x.sum()
    for k in range(maxit):
        rp, rd, mu = A @ x - b, A.T @ y + s - c, x @ s / n
        if max(np.linalg.norm(rp) / (1 + np.linalg.norm(b)), np.linalg.norm(rd) / (1 + np.linalg.norm(c)),
               abs(c @ x - b @ y) / (1 + abs(c @ x))) < tol:
            return x, y, s, k
        d = x / s; M = (A * d) @ A.T; L = np.linalg.cholesky(M + 1e-14 * np.eye(m))
        solve = lambda r: np.linalg.solve(L.T, np.linalg.solve(L, r))

        def direction(rxs):
            # Newton system:  A dx = -rp,  A'dy + ds = -rd,  S dx + X ds = -rxs
            # eliminate ds and dx  ->  (A D A') dy = -rp + A (rxs/s - d*rd)
            dy = solve(-rp + A @ (rxs / s - d * rd))
            ds_ = -rd - A.T @ dy
            dx_ = (-rxs - x * ds_) / s
            return dx_, dy, ds_

        # predictor
        dxa, dya, dsa = direction(x * s)
        ap, ad = step_length(x, dxa), step_length(s, dsa)
        mu_aff = (x + ap * dxa) @ (s + ad * dsa) / n
        sigma = (mu_aff / mu) ** 3
        # corrector
        dx_, dy_, ds_ = direction(x * s + dxa * dsa - sigma * mu)
        ap, ad = 0.99 * step_length(x, dx_), 0.99 * step_length(s, ds_)
        x, y, s = x + ap * dx_, y + ad * dy_, s + ad * ds_
    raise RuntimeError("no convergence")


if __name__ == "__main__":
    rng = np.random.default_rng(11)
    for m, n in [(30, 80), (120, 400), (300, 1000)]:
        A = rng.normal(size=(m, n)); x0 = rng.uniform(0, 1, n) * (rng.random(n) < 0.5)
        b = A @ x0; c = A.T @ rng.normal(size=m) + rng.uniform(0.1, 1, n)   # primal & dual feasible
        x, y, s, k = mehrotra(A, b, c)
        ref = linprog(c, A_eq=A, b_eq=b, bounds=(0, None), method="highs")
        print(f"m={m:4d} n={n:5d}: IPM {k:2d} iterations, obj={c@x:.8f}  HiGHS obj={ref.fun:.8f}  "
              f"gap={abs(c@x-ref.fun):.1e}")
        assert abs(c @ x - ref.fun) < 1e-6 * (1 + abs(ref.fun))
    print("Advanced 04 OK")
