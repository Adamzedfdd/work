"""
Advanced 02 - L-shaped method (Benders decomposition) for the Farmer two-stage stochastic LP.

Master:      min c^T x + theta   s.t. sum x <= 500, x >= 0, theta >= optimality cuts
Subproblem:  Q_s(x) = min q^T y  s.t. W y >= h - T_s x  (complete recourse: always feasible here)
Optimality cut from subproblem duals pi_s:  theta >= sum_s p_s pi_s^T (h - T_s x)
Converges when upper bound (c^T x + E Q(x)) meets lower bound (master objective).
Target: the extensive-form optimum, profit 108,390 (Lab 08).
"""
import numpy as np
from scipy.optimize import linprog

cost = np.array([150, 230, 260]); base = np.array([2.5, 3.0, 20.0])
scen, prob = [1.2, 1.0, 0.8], [1 / 3] * 3
# recourse y = [sell_w, sell_c, sell_b_hi, sell_b_lo, buy_w, buy_c]
q = np.array([-170, -150, -36, -10, 238, 210])
#      rows: wheat balance, corn balance, beet balance, beet quota  (all written as  G y >= rhs)
G = np.array([[-1, 0, 0, 0, 1, 0], [0, -1, 0, 0, 0, 1], [0, 0, -1, -1, 0, 0], [0, 0, -1, 0, 0, 0]])


def rhs(x, f):  # need - yield*x for wheat/corn ; -yield*x for beets ; -6000 quota
    y = base * f * x
    return np.array([200 - y[0], 240 - y[1], -y[2], -6000.0])


def d_rhs(f):  # d rhs / dx
    return np.array([[-base[0] * f, 0, 0], [0, -base[1] * f, 0], [0, 0, -base[2] * f], [0, 0, 0]])


def subproblem(x, f):
    r = linprog(q, A_ub=-G, b_ub=-rhs(x, f), bounds=(0, None), method="highs")
    return r.fun, -r.ineqlin.marginals  # duals pi >= 0 for G y >= rhs


if __name__ == "__main__":
    cuts_a, cuts_b = [], []           # theta >= a^T x + b
    UB, LB, it = np.inf, -np.inf, 0
    while it == 0 or UB - LB > 1e-6 * abs(UB):
        it += 1
        A = [[1, 1, 1, 0]] + [list(a) + [-1] for a in cuts_a]
        b = [500] + [-bb for bb in cuts_b]
        m = linprog(np.r_[cost, 1], A_ub=A, b_ub=b,
                    bounds=[(0, None)] * 3 + [(-1e7, None)], method="highs")
        x, LB = m.x[:3], m.fun
        EQ, a, bb = 0.0, np.zeros(3), 0.0
        for f, p in zip(scen, prob):
            val, pi = subproblem(x, f); EQ += p * val
            a += p * pi @ d_rhs(f); bb += p * (pi @ rhs(x, f) - pi @ d_rhs(f) @ x)
        UB = min(UB, cost @ x + EQ)
        cuts_a.append(a); cuts_b.append(bb)
        print(f"iter {it:2d}: profit upper bound (master)={-LB:>12,.1f}   best profit found={-UB:>12,.1f}   x={np.round(x,1)}")
    print(f"L-shaped converged in {it} iterations: profit = {-UB:,.0f}")
    assert abs(-UB - 108390) < 1
    print("Advanced 02 OK")
