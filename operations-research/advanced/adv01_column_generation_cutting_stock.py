"""
Advanced 01 - Column generation (Gilmore-Gomory) for the cutting-stock problem.

Master LP (restricted to known patterns P):   min sum_p z_p   s.t.  sum_p a_ip z_p >= d_i,  z >= 0
Pricing problem (integer knapsack):           max sum_i y_i a_i  s.t. sum_i w_i a_i <= W, a_i in Z+
A new pattern improves the LP iff its reduced cost 1 - y^T a < 0, i.e. knapsack value > 1.
At convergence the LP value is the Gilmore-Gomory bound; ceil(LP) is a valid lower bound on rolls.
We then solve the integer master over the generated columns (a "price-and-branch" heuristic) and
report the proven gap vs ceil(LP). Full branch-and-price would branch inside the column generation.
"""
import math
import numpy as np
from scipy.optimize import linprog, milp, LinearConstraint, Bounds

W = 100
widths = np.array([45, 36, 31, 14, 22, 18])
demand = np.array([97, 610, 395, 211, 180, 340])


def price(y):
    """Unbounded integer knapsack DP on duals y: returns best pattern and value."""
    best = np.zeros(W + 1); choice = [-1] * (W + 1)
    for cap in range(1, W + 1):
        best[cap] = best[cap - 1]; choice[cap] = -1
        for i, w in enumerate(widths):
            if w <= cap and best[cap - w] + y[i] > best[cap] + 1e-12:
                best[cap] = best[cap - w] + y[i]; choice[cap] = i
    a = np.zeros(len(widths), dtype=int); cap = W
    while cap > 0:
        if choice[cap] == -1:
            cap -= 1
        else:
            a[choice[cap]] += 1; cap -= widths[choice[cap]]
    return a, best[W]


if __name__ == "__main__":
    # initial columns: homogeneous patterns
    patterns = [np.eye(len(widths), dtype=int)[i] * (W // w) for i, w in enumerate(widths)]
    it = 0
    while True:
        A = np.array(patterns).T
        lp = linprog(np.ones(A.shape[1]), A_ub=-A, b_ub=-demand, bounds=(0, None), method="highs")
        y = -lp.ineqlin.marginals                      # duals of covering constraints
        a, val = price(y); it += 1
        if val <= 1 + 1e-9:
            break
        patterns.append(a)
    A = np.array(patterns).T
    lb = math.ceil(lp.fun - 1e-9)
    ip = milp(np.ones(A.shape[1]), constraints=LinearConstraint(A, demand, np.inf),
              integrality=np.ones(A.shape[1]), bounds=Bounds(0, np.inf))
    print(f"Column generation: {it} pricing rounds, {len(patterns)} columns")
    print(f"LP bound = {lp.fun:.4f}  ->  lower bound {lb} rolls")
    print(f"Integer master over generated columns = {ip.fun:.0f} rolls (gap {ip.fun - lb:.0f})")
    for k in np.nonzero(ip.x > 0.5)[0]:
        print(f"   cut {int(round(ip.x[k])):4d} rolls with pattern {dict((int(widths[i]), int(c)) for i, c in enumerate(patterns[k]) if c)}")
    assert ip.fun >= lb
    print("Advanced 01 OK")
