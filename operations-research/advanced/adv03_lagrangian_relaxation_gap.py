"""
Advanced 03 - Lagrangian relaxation + subgradient optimization for the Generalized Assignment Problem.

GAP: assign each job j to exactly one agent i; agent capacity sum_j a_ij x_ij <= b_i; min total cost.
Relax the assignment constraints sum_i x_ij = 1 with multipliers u_j (free):
  L(u) = sum_j u_j + sum_i min { sum_j (c_ij - u_j) x_ij : sum_j a_ij x_ij <= b_i, x binary }
which decomposes into one 0/1 knapsack per agent. L(u) is a lower bound for every u, and
max_u L(u) >= LP bound (the knapsack subproblem lacks the integrality property, Geoffrion 1974).
We also build feasible solutions from the Lagrangian solution (a Lagrangian heuristic).
"""
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds, linprog

rng = np.random.default_rng(4)
m, n = 5, 30
c = rng.integers(10, 50, (m, n)).astype(float); a = rng.integers(5, 25, (m, n))
b = (0.8 * a.sum(axis=1) / m).astype(int)


def knap_min(costs, weights, cap):
    """0/1 knapsack minimizing cost (only negative-cost items are worth taking) via DP."""
    best = np.zeros(cap + 1); keep = np.zeros((len(costs), cap + 1), bool)
    for j in range(len(costs)):
        if costs[j] >= 0:
            continue
        w = weights[j]
        for k in range(cap, w - 1, -1):
            if best[k - w] + costs[j] < best[k]:
                best[k] = best[k - w] + costs[j]; keep[j, k] = True
    x = np.zeros(len(costs)); k = cap
    for j in range(len(costs) - 1, -1, -1):
        if keep[j, k]:
            x[j] = 1; k -= weights[j]
    return best[cap], x


def repair(X):
    """Lagrangian heuristic: keep fitting Lagrangian choices, place the rest by regret,
    fall back to the agent using the smallest share of its remaining capacity, then
    improve with shift moves. Returns the cost (inf if no feasible assignment was found)."""
    load = np.zeros(m); assign = -np.ones(n, int)
    for j in np.argsort(-a.min(axis=0)):
        agents = np.nonzero(X[:, j] > .5)[0]
        if len(agents) == 1 and load[agents[0]] + a[agents[0], j] <= b[agents[0]]:
            assign[j] = agents[0]; load[agents[0]] += a[agents[0], j]
    for j in sorted(np.nonzero(assign < 0)[0], key=lambda j: -a[:, j].min()):
        fits = [i for i in range(m) if load[i] + a[i, j] <= b[i]]
        if not fits:
            return np.inf
        i = min(fits, key=lambda i: (c[i, j], a[i, j] / (b[i] - load[i])))
        assign[j] = i; load[i] += a[i, j]
    improved = True
    while improved:  # shift moves: move one job to a cheaper agent with room
        improved = False
        for j in range(n):
            i0 = assign[j]
            for i in np.argsort(c[:, j]):
                if c[i, j] < c[i0, j] and load[i] + a[i, j] <= b[i]:
                    load[i0] -= a[i0, j]; load[i] += a[i, j]; assign[j] = i; improved = True; break
    return c[assign, np.arange(n)].sum()


if __name__ == "__main__":
    nv = m * n; cost = c.ravel()
    Aeq = np.zeros((n, nv)); Acap = np.zeros((m, nv))
    for i in range(m):
        for j in range(n):
            Aeq[j, i * n + j] = 1; Acap[i, i * n + j] = a[i, j]
    cons = [LinearConstraint(Aeq, 1, 1), LinearConstraint(Acap, -np.inf, b)]
    opt = milp(cost, constraints=cons, integrality=np.ones(nv), bounds=Bounds(0, 1)).fun
    lp = linprog(cost, A_eq=Aeq, b_eq=np.ones(n), A_ub=Acap, b_ub=b, bounds=(0, 1), method="highs").fun

    u = c.min(axis=0); best_lb, best_ub = -np.inf, np.inf; step = 2.0
    for k in range(400):
        L, X = u.sum(), np.zeros((m, n))
        for i in range(m):
            v, X[i] = knap_min(c[i] - u, a[i], b[i]); L += v
        best_lb = max(best_lb, L); best_ub = min(best_ub, repair(X))
        g = 1 - X.sum(axis=0)                      # subgradient of L at u
        if not g.any():
            break
        target = best_ub if np.isfinite(best_ub) else 1.05 * abs(L) + 1
        u = u + step * (target - L) / (g @ g) * g  # Polyak step
        if k % 40 == 39:
            step /= 2
    print(f"LP relaxation bound  : {lp:.2f}")
    print(f"Lagrangian bound     : {best_lb:.2f}   (>= LP bound: {best_lb >= lp - 1e-6})")
    print(f"Lagrangian heuristic : {best_ub:.0f}")
    print(f"Optimal (HiGHS MILP) : {opt:.0f}   -> proven heuristic gap {100*(best_ub-best_lb)/best_ub:.2f}%")
    assert best_lb <= opt + 1e-6 <= best_ub + 1e-6
    print("Advanced 03 OK")
