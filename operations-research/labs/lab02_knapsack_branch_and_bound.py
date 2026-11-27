"""
Lab 02 - Integer programming: branch-and-bound vs dynamic programming vs a MIP solver.

0/1 knapsack:  max sum v_i x_i  s.t. sum w_i x_i <= W, x_i in {0,1}

Key ideas you should see in the output:
  * LP relaxation (fractional knapsack, solved greedily by v/w ratio) gives an UPPER bound.
  * Any feasible integer solution gives a LOWER bound (the incumbent).
  * Prune a node when its bound <= incumbent. The "gap" = (bound - incumbent)/incumbent.
  * DP solves it in O(nW) - pseudo-polynomial (knapsack is weakly NP-hard).

Exercises:
  1. Compare node counts for depth-first vs best-first search.
  2. Add a cover inequality cut at the root and measure the bound improvement.
  3. Make weights large (e.g. 10^7) - watch DP become impractical while B&B still works.
"""
import heapq
import random
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds


def lp_bound(items, W, fixed):
    """Fractional knapsack bound given fixed decisions {i: 0/1}. Items pre-sorted by ratio."""
    val = wt = 0.0
    for i, (v, w) in enumerate(items):
        if fixed.get(i) == 1:
            val += v; wt += w
    if wt > W:
        return -1, None  # infeasible
    cap = W - wt
    frac_item = None
    for i, (v, w) in enumerate(items):
        if i in fixed:
            continue
        if w <= cap:
            cap -= w; val += v
        else:
            val += v * cap / w; frac_item = i
            break
    return val, frac_item


def branch_and_bound(values, weights, W):
    order = sorted(range(len(values)), key=lambda i: -values[i] / weights[i])
    items = [(values[i], weights[i]) for i in order]
    best_val, best_fix, nodes = 0, {}, 0
    root_bound, _ = lp_bound(items, W, {})
    heap = [(-root_bound, 0, {})]  # best-first search
    counter = 1
    while heap:
        negb, _, fixed = heapq.heappop(heap)
        nodes += 1
        if -negb <= best_val + 1e-9:
            continue  # prune by bound
        bound, frac = lp_bound(items, W, fixed)
        if bound < 0 or bound <= best_val + 1e-9:
            continue
        if frac is None:  # LP solution is integral -> new incumbent
            sol = dict(fixed)
            cap = W - sum(items[i][1] for i, f in fixed.items() if f == 1)
            for i, (v, w) in enumerate(items):
                if i not in sol:
                    sol[i] = 1 if w <= cap else 0
                    cap -= w * sol[i]
            val = sum(items[i][0] for i, f in sol.items() if f == 1)
            if val > best_val:
                best_val, best_fix = val, sol
            continue
        for choice in (1, 0):  # branch on the fractional variable
            child = dict(fixed); child[frac] = choice
            b, _ = lp_bound(items, W, child)
            if b > best_val:
                heapq.heappush(heap, (-b, counter, child)); counter += 1
    chosen = sorted(order[i] for i, f in best_fix.items() if f == 1)
    return best_val, chosen, nodes, root_bound


def dp_knapsack(values, weights, W):
    best = [0] * (W + 1)
    for v, w in zip(values, weights):
        for cap in range(W, w - 1, -1):
            best[cap] = max(best[cap], best[cap - w] + v)
    return best[W]


if __name__ == "__main__":
    random.seed(7)
    n = 40
    weights = [random.randint(10, 60) for _ in range(n)]
    values = [w + random.randint(-5, 15) for w in weights]   # correlated = harder instance
    W = sum(weights) // 3

    bb_val, chosen, nodes, root = branch_and_bound(values, weights, W)
    dp_val = dp_knapsack(values, weights, W)
    res = milp(c=-np.array(values), constraints=LinearConstraint([weights], -np.inf, W),
               integrality=np.ones(n), bounds=Bounds(0, 1))
    print(f"Root LP bound      : {root:.2f}")
    print(f"Branch & bound     : {bb_val}  (nodes explored: {nodes})")
    print(f"Dynamic programming: {dp_val}")
    print(f"HiGHS MILP         : {-res.fun:.0f}")
    print(f"Root integrality gap: {100*(root-bb_val)/bb_val:.3f}%")
    assert bb_val == dp_val == round(-res.fun)
    print("Lab 02 OK")
