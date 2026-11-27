"""
Lab 03 - Traveling Salesman: exact MIP with lazy subtour cuts vs heuristics.

Exact model (DFJ, symmetric):
  min sum_{i<j} d_ij x_ij
  s.t. sum_{j} x_ij = 2            for every city i   (degree constraints)
       sum_{i,j in S} x_ij <= |S|-1 for every subset S (subtour elimination - exponentially many!)
We add subtour cuts ONLY when violated (row generation / "lazy constraints").

Heuristics: nearest neighbour -> 2-opt local search -> simulated annealing (Or-opt style moves).
You will see the optimality gap of each heuristic, measured against the proven optimum.

Exercises:
  1. Replace DFJ with MTZ constraints (u_i - u_j + n x_ij <= n-1) and compare LP bound & runtime.
  2. Implement Or-opt (move a segment of 1-3 cities) and see how much it adds on top of 2-opt.
  3. Grow n to 60, 100: the exact approach still works for a while - why? (strong LP bound)
"""
import math
import random
import itertools
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds


def make_instance(n, seed=1):
    rng = random.Random(seed)
    pts = [(rng.random() * 100, rng.random() * 100) for _ in range(n)]
    D = [[math.dist(p, q) for q in pts] for p in pts]
    return pts, D


def tour_length(tour, D):
    return sum(D[tour[k]][tour[(k + 1) % len(tour)]] for k in range(len(tour)))


def components(n, edges):
    adj = {i: [] for i in range(n)}
    for i, j in edges:
        adj[i].append(j); adj[j].append(i)
    seen, comps = set(), []
    for s in range(n):
        if s in seen:
            continue
        stack, comp = [s], []
        while stack:
            u = stack.pop()
            if u in seen:
                continue
            seen.add(u); comp.append(u); stack.extend(adj[u])
        comps.append(comp)
    return comps


def solve_tsp_exact(D):
    n = len(D)
    E = list(itertools.combinations(range(n), 2))
    idx = {e: k for k, e in enumerate(E)}
    c = np.array([D[i][j] for i, j in E])
    rows, lbs, ubs = [], [], []
    for v in range(n):  # degree = 2
        r = np.zeros(len(E))
        for u in range(n):
            if u != v:
                r[idx[(min(u, v), max(u, v))]] = 1
        rows.append(r); lbs.append(2); ubs.append(2)
    rounds = 0
    while True:
        res = milp(c, constraints=LinearConstraint(np.array(rows), lbs, ubs),
                   integrality=np.ones(len(E)), bounds=Bounds(0, 1))
        chosen = [E[k] for k in range(len(E)) if res.x[k] > 0.5]
        comps = components(n, chosen)
        rounds += 1
        if len(comps) == 1:
            break
        for S in comps:  # add one subtour cut per component
            r = np.zeros(len(E))
            for i, j in itertools.combinations(sorted(S), 2):
                r[idx[(i, j)]] = 1
            rows.append(r); lbs.append(-np.inf); ubs.append(len(S) - 1)
    return res.fun, rounds, len(rows) - n


def nearest_neighbour(D, start=0):
    n = len(D); tour = [start]; left = set(range(n)) - {start}
    while left:
        nxt = min(left, key=lambda j: D[tour[-1]][j]); tour.append(nxt); left.remove(nxt)
    return tour


def two_opt(tour, D):
    n = len(tour); improved = True
    while improved:
        improved = False
        for i in range(n - 1):
            for j in range(i + 2, n if i > 0 else n - 1):
                a, b, c_, d = tour[i], tour[i + 1], tour[j], tour[(j + 1) % n]
                delta = D[a][c_] + D[b][d] - D[a][b] - D[c_][d]
                if delta < -1e-10:
                    tour[i + 1:j + 1] = reversed(tour[i + 1:j + 1]); improved = True
    return tour


def simulated_annealing(tour, D, iters=200_000, T0=10.0, alpha=0.99997, seed=0):
    rng = random.Random(seed); n = len(tour)
    cur = tour[:]; cur_len = tour_length(cur, D); best, best_len = cur[:], cur_len; T = T0
    for _ in range(iters):
        i, j = sorted(rng.sample(range(n), 2))
        if j - i < 2:
            continue
        a, b, c_, d = cur[i], cur[i + 1], cur[j], cur[(j + 1) % n]
        delta = D[a][c_] + D[b][d] - D[a][b] - D[c_][d]
        if delta < 0 or rng.random() < math.exp(-delta / T):
            cur[i + 1:j + 1] = reversed(cur[i + 1:j + 1]); cur_len += delta
            if cur_len < best_len - 1e-12:
                best, best_len = cur[:], cur_len
        T *= alpha
    return best, best_len


if __name__ == "__main__":
    pts, D = make_instance(30, seed=3)
    opt, rounds, cuts = solve_tsp_exact(D)
    nn = nearest_neighbour(D); nn_len = tour_length(nn, D)
    t2 = two_opt(nn[:], D); t2_len = tour_length(t2, D)
    sa, sa_len = simulated_annealing(nn, D)
    sa = two_opt(sa, D); sa_len = tour_length(sa, D)
    print(f"Exact optimum (DFJ + lazy cuts): {opt:.3f}  [{rounds} MIP solves, {cuts} subtour cuts]")
    for name, L in [("Nearest neighbour", nn_len), ("NN + 2-opt", t2_len), ("SA + 2-opt", sa_len)]:
        print(f"{name:18s}: {L:.3f}   gap = {100*(L-opt)/opt:6.2f}%")
    assert min(nn_len, t2_len, sa_len) >= opt - 1e-6
    print("Lab 03 OK")
