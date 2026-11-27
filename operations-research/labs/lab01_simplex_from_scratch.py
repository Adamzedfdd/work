"""
Lab 01 - The simplex method from scratch (tableau form, Bland's rule).

Goal: understand EXACTLY what a solver does on an LP:
    max c^T x   s.t.  A x <= b,  x >= 0   (with b >= 0 so the slack basis is feasible)

We then check our answer and the dual prices against HiGHS (scipy.optimize.linprog).

Exercises:
  1. Print the tableau at every pivot and identify the basis each time.
  2. Replace Bland's rule with "largest coefficient" (Dantzig's rule) and count pivots.
  3. Add a constraint that makes the LP unbounded / infeasible and watch what happens.
  4. Implement Phase I (artificial variables) so b may contain negative entries.
"""
import numpy as np
from scipy.optimize import linprog


def simplex_max(c, A, b, verbose=False, tol=1e-9):
    m, n = A.shape
    # Tableau: [A | I | b] with objective row [-c | 0 | 0]
    T = np.zeros((m + 1, n + m + 1))
    T[:m, :n] = A
    T[:m, n:n + m] = np.eye(m)
    T[:m, -1] = b
    T[-1, :n] = -c
    basis = list(range(n, n + m))
    pivots = 0
    while True:
        # Bland's rule: lowest index with negative reduced cost -> no cycling
        entering = next((j for j in range(n + m) if T[-1, j] < -tol), None)
        if entering is None:
            break  # optimal: all reduced costs >= 0
        col = T[:m, entering]
        ratios = [(T[i, -1] / col[i], basis[i], i) for i in range(m) if col[i] > tol]
        if not ratios:
            raise ValueError("LP is unbounded")
        _, _, leave_row = min(ratios)  # min ratio test, ties by lowest basis index
        T[leave_row] /= T[leave_row, entering]
        for i in range(m + 1):
            if i != leave_row:
                T[i] -= T[i, entering] * T[leave_row]
        basis[leave_row] = entering
        pivots += 1
        if verbose:
            print(f"pivot {pivots}: x{entering} enters, row {leave_row} leaves, z={T[-1,-1]:.4f}")
    x = np.zeros(n + m)
    for i, bi in enumerate(basis):
        x[bi] = T[i, -1]
    duals = T[-1, n:n + m]  # reduced costs of slacks = shadow prices y
    return x[:n], T[-1, -1], duals, pivots


if __name__ == "__main__":
    # Classic product-mix: 3 products, 3 resources (hours of machining, assembly, finishing)
    c = np.array([20.0, 30.0, 25.0])           # profit per unit
    A = np.array([[2.0, 3.0, 1.0],             # machining hours
                  [1.0, 2.0, 3.0],             # assembly hours
                  [2.0, 1.0, 2.0]])            # finishing hours
    b = np.array([120.0, 100.0, 90.0])

    x, z, y, k = simplex_max(c, A, b, verbose=True)
    print(f"\nOur simplex : x={np.round(x,4)}, profit={z:.4f}, pivots={k}")
    print(f"Shadow prices y (value of one more hour of each resource): {np.round(y,4)}")

    res = linprog(-c, A_ub=A, b_ub=b, bounds=[(0, None)] * 3, method="highs")
    hy = -res.ineqlin.marginals
    print(f"HiGHS       : x={np.round(res.x,4)}, profit={-res.fun:.4f}")
    print(f"HiGHS duals : {np.round(hy,4)}")
    assert abs(z + res.fun) < 1e-6 and np.allclose(y, hy, atol=1e-6)

    # Strong duality check: c^T x = b^T y
    print(f"Strong duality: c.x={c@x:.4f}  b.y={b@y:.4f}")
    # Complementary slackness: y_i * (b - Ax)_i = 0
    print(f"Complementary slackness y*(b-Ax) = {np.round(y*(b-A@x),8)}")
    print("Lab 01 OK")
