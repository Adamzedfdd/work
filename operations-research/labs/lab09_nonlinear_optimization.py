"""
Lab 09 - Continuous optimization: gradient descent vs Newton, and a log-barrier interior-point method.

Part A - unconstrained: minimize the Rosenbrock function f(x,y) = (1-x)^2 + 100(y-x^2)^2.
  * Gradient descent with Armijo backtracking: linear (slow) convergence on ill-conditioned valleys.
  * Newton's method with line search: quadratic convergence near the optimum.

Part B - constrained convex QP: min 1/2 x'Qx + c'x  s.t. Ax <= b
  Log-barrier: min t*f(x) - sum log(b - Ax), increase t by mu each outer step.
  Duality gap after centering = m/t  (m = #constraints) -> a certificate of optimality.
  We verify the KKT conditions at the end:
     stationarity  Qx + c + A'lam = 0,  primal feasibility Ax <= b,
     dual feasibility lam >= 0,  complementary slackness lam_i (b - Ax)_i = 0.

Exercises:
  1. Add momentum (heavy ball) / Nesterov acceleration to Part A and compare iteration counts.
  2. Implement BFGS and compare with scipy.optimize.minimize(method='BFGS').
  3. Turn Part B into a primal-dual interior-point method (Newton on the perturbed KKT system).
"""
import numpy as np
from scipy.optimize import minimize


def rosen(z):
    x, y = z; return (1 - x) ** 2 + 100 * (y - x * x) ** 2
def rosen_g(z):
    x, y = z; return np.array([-2 * (1 - x) - 400 * x * (y - x * x), 200 * (y - x * x)])
def rosen_H(z):
    x, y = z; return np.array([[2 - 400 * (y - 3 * x * x), -400 * x], [-400 * x, 200]])


def backtrack(f, x, d, g, a=1.0, beta=0.5, c1=1e-4):
    while f(x + a * d) > f(x) + c1 * a * g @ d:
        a *= beta
    return a


def gradient_descent(x, tol=1e-6, maxit=100_000):
    for k in range(maxit):
        g = rosen_g(x)
        if np.linalg.norm(g) < tol:
            return x, k
        x = x + backtrack(rosen, x, -g, g) * -g
    return x, maxit


def newton(x, tol=1e-10, maxit=100):
    for k in range(maxit):
        g = rosen_g(x)
        if np.linalg.norm(g) < tol:
            return x, k
        H = rosen_H(x)
        try:
            d = -np.linalg.solve(H, g)
            if g @ d >= 0: d = -g          # not a descent direction -> fall back
        except np.linalg.LinAlgError:
            d = -g
        x = x + backtrack(rosen, x, d, g) * d
    return x, maxit


def barrier_qp(Q, c, A, b, x0, t=1.0, mu=10.0, eps=1e-9):
    x = x0.copy(); m = len(b)
    assert np.all(A @ x0 < b), "need a strictly feasible start"
    while m / t > eps:
        for _ in range(100):  # centering by damped Newton
            s = b - A @ x
            g = t * (Q @ x + c) + A.T @ (1 / s)
            H = t * Q + A.T @ np.diag(1 / s ** 2) @ A
            dx = -np.linalg.solve(H, g)
            if -g @ dx / 2 < 1e-12:
                break
            step = 1.0
            while np.any(b - A @ (x + step * dx) <= 0):
                step *= 0.5
            phi = lambda z: t * (0.5 * z @ Q @ z + c @ z) - np.sum(np.log(b - A @ z))
            while phi(x + step * dx) > phi(x) + 0.25 * step * g @ dx:
                step *= 0.5
            x = x + step * dx
        lam = 1 / (t * (b - A @ x))     # dual estimate from the central path
        t *= mu
    return x, lam


if __name__ == "__main__":
    x0 = np.array([-1.2, 1.0])
    xg, kg = gradient_descent(x0.copy()); xn, kn = newton(x0.copy())
    print(f"Gradient descent: {kg:6d} iterations -> {np.round(xg, 6)}")
    print(f"Newton          : {kn:6d} iterations -> {np.round(xn, 10)}")
    print(f"scipy BFGS      : {minimize(rosen, x0, jac=rosen_g, method='BFGS').nit:6d} iterations")

    # Portfolio-style QP: minimize risk - return, budget <= 1, x >= 0, each weight <= 0.4
    rng = np.random.default_rng(0); n = 5
    F = rng.normal(size=(n, n)); Q = F @ F.T / n + 0.05 * np.eye(n); c = -rng.uniform(0.05, 0.2, n)
    A = np.vstack([np.ones(n), -np.eye(n), np.eye(n)]); b = np.r_[1.0, np.zeros(n), 0.4 * np.ones(n)]
    x, lam = barrier_qp(Q, c, A, b, x0=np.full(n, 0.1))
    print("\nBarrier QP solution:", np.round(x, 6))
    print("KKT stationarity residual :", f"{np.linalg.norm(Q @ x + c + A.T @ lam):.2e}")
    print("max complementary slackness:", f"{np.max(np.abs(lam * (b - A @ x))):.2e}")
    ref = minimize(lambda z: 0.5 * z @ Q @ z + c @ z, np.full(n, 0.1), method="SLSQP",
                   constraints=[{"type": "ineq", "fun": lambda z: b - A @ z}], options={"ftol": 1e-12})
    print("SLSQP reference           :", np.round(ref.x, 6))
    assert np.allclose(x, ref.x, atol=1e-4)
    print("Lab 09 OK")
