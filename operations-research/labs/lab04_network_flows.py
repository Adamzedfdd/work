"""
Lab 04 - Network optimization: shortest paths, max-flow/min-cut, min-cost flow & total unimodularity.

What to notice:
  * Dijkstra needs non-negative arc costs; Bellman-Ford handles negatives and detects negative cycles.
  * Max-flow value == min-cut capacity (strong duality for a special LP).
  * Min-cost flow as an LP returns an INTEGER solution with no integrality constraints:
    the node-arc incidence matrix is totally unimodular (TU), so every vertex of the polytope is integral.

Exercises:
  1. Add a negative cycle and show Bellman-Ford detects it.
  2. Formulate the assignment problem as min-cost flow and compare to scipy.optimize.linear_sum_assignment.
  3. Write the dual of max-flow and interpret its 0/1 optimal solution as a cut.
"""
import heapq
from collections import deque, defaultdict
import numpy as np
import networkx as nx
from scipy.optimize import linprog


def dijkstra(adj, s):
    dist = {s: 0}; pq = [(0, s)]; done = set()
    while pq:
        d, u = heapq.heappop(pq)
        if u in done:
            continue
        done.add(u)
        for v, w in adj[u]:
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd; heapq.heappush(pq, (nd, v))
    return dist


def bellman_ford(nodes, arcs, s):
    dist = {v: float("inf") for v in nodes}; dist[s] = 0
    for _ in range(len(nodes) - 1):
        for u, v, w in arcs:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in arcs:
        if dist[u] + w < dist[v]:
            raise ValueError("negative cycle reachable from source")
    return dist


def edmonds_karp(cap, s, t):
    """Max flow with BFS augmenting paths: O(V E^2)."""
    res = defaultdict(lambda: defaultdict(int))
    for u in cap:
        for v, c in cap[u].items():
            res[u][v] += c
    flow = 0
    while True:
        parent = {s: None}; q = deque([s])
        while q and t not in parent:
            u = q.popleft()
            for v, c in res[u].items():
                if c > 0 and v not in parent:
                    parent[v] = u; q.append(v)
        if t not in parent:
            break
        path, v = [], t
        while parent[v] is not None:
            path.append((parent[v], v)); v = parent[v]
        aug = min(res[u][v] for u, v in path)
        for u, v in path:
            res[u][v] -= aug; res[v][u] += aug
        flow += aug
    # nodes reachable in residual graph = source side of a minimum cut
    S = set(parent)
    return flow, S


if __name__ == "__main__":
    arcs = [("s", "a", 4), ("s", "b", 2), ("a", "b", 1), ("a", "c", 5), ("b", "c", 8),
            ("b", "d", 10), ("c", "d", 2), ("c", "t", 6), ("d", "t", 3)]
    nodes = sorted({u for u, _, _ in arcs} | {v for _, v, _ in arcs})
    adj = defaultdict(list)
    for u, v, w in arcs:
        adj[u].append((v, w))
    d1 = dijkstra(adj, "s"); d2 = bellman_ford(nodes, arcs, "s")
    G = nx.DiGraph(); G.add_weighted_edges_from(arcs)
    d3 = nx.single_source_dijkstra_path_length(G, "s")
    print("Shortest distances:", dict(sorted(d1.items())))
    assert d1 == d2 == d3

    cap = defaultdict(dict)
    capacities = {("s", "a"): 10, ("s", "b"): 10, ("a", "b"): 15, ("a", "c"): 9,
                  ("b", "d"): 8, ("c", "d"): 4, ("c", "t"): 10, ("d", "t"): 10}
    for (u, v), c in capacities.items():
        cap[u][v] = c
    f, S = edmonds_karp(cap, "s", "t")
    cut = [(u, v) for (u, v) in capacities if u in S and v not in S]
    print(f"Max flow = {f}; min cut arcs = {cut}; cut capacity = {sum(capacities[e] for e in cut)}")
    assert f == sum(capacities[e] for e in cut)

    # Min-cost flow as LP: send 12 units s->t, costs per arc, capacities as bounds.
    cost = {("s", "a"): 2, ("s", "b"): 4, ("a", "b"): 1, ("a", "c"): 6,
            ("b", "d"): 3, ("c", "d"): 1, ("c", "t"): 2, ("d", "t"): 5}
    E = list(capacities); N = sorted({u for u, _ in E} | {v for _, v in E})
    Aeq = np.zeros((len(N), len(E)))  # node-arc incidence matrix (TU!)
    for k, (u, v) in enumerate(E):
        Aeq[N.index(u), k] = 1; Aeq[N.index(v), k] = -1
    supply = np.array([12 if n == "s" else -12 if n == "t" else 0 for n in N])
    r = linprog([cost[e] for e in E], A_eq=Aeq, b_eq=supply,
                bounds=[(0, capacities[e]) for e in E], method="highs-ds")
    print("Min-cost flow (pure LP, no integrality imposed):",
          {f"{u}->{v}": round(float(x), 6) for (u, v), x in zip(E, r.x) if x > 1e-9}, " cost =", float(r.fun))
    assert np.allclose(r.x, np.round(r.x))
    print("Lab 04 OK")
