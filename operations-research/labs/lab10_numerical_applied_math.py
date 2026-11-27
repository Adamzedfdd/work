"""
Lab 10 - Core applied mathematics numerics every OR person needs.

  A. Conditioning: normal equations square the condition number; QR does not.
  B. Root finding: bisection (linear), secant (order ~1.618), Newton (quadratic).
  C. ODEs: Euler (order 1) vs RK4 (order 4) - empirical order of convergence on an SIR epidemic.
  D. PDEs: heat equation u_t = u_xx. Explicit FTCS is stable only if r = dt/dx^2 <= 1/2;
     Crank-Nicolson is unconditionally stable and second order in time.

Exercises:
  1. In C, halve h repeatedly and plot log(error) vs log(h); read off the slope.
  2. In D, set r = 0.51 for FTCS and watch the high-frequency mode explode (von Neumann analysis).
  3. Fit a Poisson regression by Newton's method (IRLS) - optimization meets numerical linear algebra.
"""
import numpy as np
from scipy.linalg import solve_banded


def part_a():
    t = np.linspace(0, 1, 50); A = np.vander(t, 12, increasing=True)   # ill-conditioned basis
    x_true = np.ones(12); b = A @ x_true
    x_ne = np.linalg.solve(A.T @ A, A.T @ b)
    Qm, Rm = np.linalg.qr(A); x_qr = np.linalg.solve(Rm, Qm.T @ b)
    print(f"[A] cond(A)={np.linalg.cond(A):.1e}, cond(A'A)={np.linalg.cond(A.T@A):.1e}")
    print(f"    error normal eqns={np.linalg.norm(x_ne-x_true):.1e}   error QR={np.linalg.norm(x_qr-x_true):.1e}")


def part_b():
    f = lambda x: x ** 3 - 2 * x - 5; df = lambda x: 3 * x * x - 2   # Newton's own 1669 example
    root = 2.0945514815423265
    lo, hi, it = 2.0, 3.0, 0
    while hi - lo > 1e-14:
        mid = (lo + hi) / 2; it += 1
        lo, hi = (mid, hi) if f(lo) * f(mid) > 0 else (lo, mid)
    x0, x1, its = 2.0, 3.0, 0
    while abs(x1 - x0) > 1e-14:
        x0, x1 = x1, x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0)); its += 1
    x, itn, errs = 3.0, 0, []
    while abs(f(x)) > 1e-15 and itn < 50:
        x -= f(x) / df(x); itn += 1; errs.append(abs(x - root))
    print(f"[B] iterations to 1e-14: bisection={it}, secant={its}, Newton={itn}")
    print(f"    Newton errors (digits double each step): {['%.1e' % e for e in errs[:5]]}")


def sir(y, beta=0.3, gamma=0.1):
    S, I, R = y; return np.array([-beta * S * I, beta * S * I - gamma * I, gamma * I])


def integrate(f, y0, T, h, method):
    y = np.array(y0, float)
    for _ in range(int(round(T / h))):
        if method == "euler":
            y = y + h * f(y)
        else:
            k1 = f(y); k2 = f(y + h / 2 * k1); k3 = f(y + h / 2 * k2); k4 = f(y + h * k3)
            y = y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
    return y


def part_c():
    y0, T = [0.99, 0.01, 0.0], 100.0
    ref = integrate(sir, y0, T, 0.001, "rk4")
    print(f"[C] SIR epidemic, final recovered fraction = {ref[2]:.6f}")
    for m in ("euler", "rk4"):
        e1 = np.linalg.norm(integrate(sir, y0, T, 0.5, m) - ref)
        e2 = np.linalg.norm(integrate(sir, y0, T, 0.25, m) - ref)
        print(f"    {m:5s}: err(h=.5)={e1:.2e} err(h=.25)={e2:.2e} -> empirical order {np.log2(e1/e2):.2f}")


def part_d():
    N, T = 50, 0.1; dx = 1.0 / N; x = np.linspace(0, 1, N + 1)
    exact = np.sin(np.pi * x) * np.exp(-np.pi ** 2 * T)
    for r in (0.4, 0.6):  # explicit FTCS
        dt = r * dx * dx; u = np.sin(np.pi * x) + 1e-6 * np.random.default_rng(0).standard_normal(N + 1)
        u[0] = u[-1] = 0
        for _ in range(int(round(T / dt))):
            u[1:-1] = u[1:-1] + r * (u[2:] - 2 * u[1:-1] + u[:-2])
        print(f"[D] FTCS r={r}: max error = {np.max(np.abs(u-exact)):.2e}" + ("  <-- UNSTABLE" if r > .5 else ""))
    dt = 0.005; r = dt / dx / dx; u = np.sin(np.pi * x); n = N - 1   # Crank-Nicolson, r = 12.5
    ab = np.zeros((3, n)); ab[0, 1:] = -r / 2; ab[1] = 1 + r; ab[2, :-1] = -r / 2
    for _ in range(int(round(T / dt))):
        rhs = (1 - r) * u[1:-1] + r / 2 * (u[2:] + u[:-2])
        u[1:-1] = solve_banded((1, 1), ab, rhs)
    print(f"    Crank-Nicolson r={r:.1f}: max error = {np.max(np.abs(u-exact)):.2e}  (stable)")


if __name__ == "__main__":
    part_a(); part_b(); part_c(); part_d(); print("Lab 10 OK")
