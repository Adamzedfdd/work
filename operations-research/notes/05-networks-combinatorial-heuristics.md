# 05 — Networks, Combinatorial Optimization & Metaheuristics

---

## 1. Graph fundamentals
Graphs `G = (V, E)` are directed or undirected, and stored as adjacency lists or incidence matrices.
Trees, cuts, paths, cycles and bipartite graphs (no odd cycles). BFS/DFS, topological order (DAGs), and strongly
connected components.

## 2. Shortest paths (Lab 04)

| Algorithm | Conditions | Complexity |
|---|---|---|
| BFS | unit weights | `O(V + E)` |
| DAG DP (topological order) | acyclic, any weights | `O(V + E)`. Also gives critical path / PERT |
| **Dijkstra** | weights ≥ 0 | `O((V + E) log V)` with a binary heap |
| **Bellman–Ford** | any weights, detects negative cycles | `O(VE)` |
| Floyd–Warshall | all pairs | `O(V³)` |
| A* | admissible heuristic | Fast in practice. Used in routing engines |

LP view: shortest path is a min-cost flow of 1 unit. The dual variables are node **potentials** `πⱼ − πᵢ ≤ cᵢⱼ`.
Bellman's equation `πⱼ = minᵢ (πᵢ + cᵢⱼ)` is the first example of dynamic programming.

## 3. Maximum flow and minimum cut
- **Max-flow min-cut theorem**: the max s–t flow value equals the min s–t cut capacity. It follows from LP duality
  plus total unimodularity (TU). Lab 04 finds flow = 17 = the capacity of cut `{a→c, b→d}`.
- Algorithms: Ford–Fulkerson (augmenting paths), **Edmonds–Karp** `O(VE²)` (Lab 04), Dinic `O(V²E)`,
  push-relabel `O(V²√E)`. Near-linear-time max flow was achieved in 2022 (Chen, Kyng, Liu, Peng, Probst Gutenberg, Sachdeva).
- Applications: bipartite matching, project selection (a closure problem), image segmentation, baseball elimination,
  and the separation of subtour cuts (Ch. 03).

## 4. Min-cost flow and its special cases
`min Σ cᵢⱼxᵢⱼ s.t. Σⱼ xᵢⱼ − Σⱼ xⱼᵢ = bᵢ, 0 ≤ x ≤ u`. Special cases are transportation, assignment, transshipment,
shortest path and max flow. The node–arc incidence matrix is **TU**, so the LP has integral vertices (Lab 04 shows this).
Algorithms: network simplex (fast in practice), successive shortest paths, cost scaling.

## 5. Matching and assignment
- Bipartite: the **Hungarian algorithm** `O(n³)` (`scipy.optimize.linear_sum_assignment`). König's theorem.
- General graphs: Edmonds' blossom algorithm, and the matching polytope with its odd-set constraints.
- Stable matching (Gale–Shapley) is used in market design such as residency matching and school choice.

## 6. Spanning trees and matroids
Kruskal and Prim (greedy). **Matroids** are exactly the structures on which greedy is optimal for every weight function.
Matroid intersection (two matroids) is still polynomial. Three is NP-hard, and the TSP can be expressed that way.

## 7. Hard combinatorial problems
- **TSP** (Lab 03): DFJ formulation with lazy subtour cuts. The Concorde solver uses branch-and-cut with comb
  inequalities and has solved instances of 85,900 cities to proven optimality.
- **Vehicle routing (VRP, CVRP, VRPTW)**: the exact state of the art is branch-cut-and-price with ng-routes and rank-1 cuts
  (VRPSolver). Heuristics: HGS (Hybrid Genetic Search, Vidal), LKH-3, ALNS.
- **Scheduling**: single machine (Smith's WSPT rule is optimal for `Σ wⱼCⱼ`, EDD for `L_max`), flow shop (Johnson's rule
  for 2 machines), job shop (NP-hard; use CP-SAT). Graham notation `α|β|γ`.
- **Bin packing, set cover, facility location, graph colouring, Steiner tree, max-cut, QAP.**

## 8. Approximation algorithms
| Problem | Guarantee | Technique |
|---|---|---|
| Metric TSP | 1.5 (Christofides). Slightly below 1.5 since 2021 (Karlin–Klein–Oveis Gharan) | MST + matching |
| Vertex cover | 2 | LP rounding / maximal matching |
| Set cover | `ln n` (best possible unless P = NP) | Greedy |
| Max-cut | 0.878 | SDP + random hyperplane |
| Knapsack | FPTAS `(1 − ε)` | Scaling + DP |
| Uncapacitated facility location | 1.488 | LP rounding + primal-dual |

## 9. Metaheuristics: when you need good solutions fast
- **Construction**: greedy, nearest neighbour (Lab 03: 12% gap), savings (Clarke–Wright for VRP).
- **Local search**: neighbourhoods such as 2-opt (Lab 03 brings the gap to 0.2%), 3-opt, Or-opt, swap and relocate.
  Lin–Kernighan (LKH) uses variable-depth moves.
- **Escaping local optima**:
  - **Simulated annealing**: accept a worse move with probability `exp(−Δ/T)` and cool `T` slowly (Lab 03 reaches the optimum).
  - **Tabu search**: short-term memory forbids reversing recent moves; aspiration criteria override it.
  - **Iterated local search, variable neighbourhood search (VNS)**.
  - **ALNS (adaptive large neighbourhood search)**: destroy and repair operators, weighted adaptively by their success.
    The workhorse for real routing.
  - **Genetic and memetic algorithms** (HGS is one, with crossover plus local search), **ant colony**, GRASP.
- **Matheuristics**: MIP inside a heuristic (fix-and-optimize, RINS, local branching, kernel search).
- **Discipline**: always report gaps against a **lower bound** (LP or Lagrangian), use multiple seeds and
  standard benchmarks (TSPLIB, CVRPLIB, Solomon), and give the algorithm a time budget rather than an iteration budget.
  No-free-lunch theorems mean no metaheuristic dominates on every problem.

## Exercises
1. Prove Dijkstra's correctness by an exchange argument, and give a negative-weight counterexample.
2. Reduce bipartite matching to max flow, then prove König's theorem from max-flow min-cut.
3. Lab 04 Ex. 2: solve the assignment problem as min-cost flow and compare it with the Hungarian algorithm.
4. Implement Clarke–Wright savings plus 2-opt for CVRP on a CVRPLIB instance and report the gap to the best known solution.
5. Prove Smith's rule by an adjacent interchange argument.
6. Implement ALNS with three destroy operators (random, worst, related/Shaw) and roulette-wheel adaptation.

## Mastery checklist
- [ ] I know which network problems are polynomial and which algorithm to use for each.
- [ ] I can prove integrality of network LPs through total unimodularity.
- [ ] I can design, tune and *honestly benchmark* a metaheuristic.
- [ ] I know the approximation landscape for the classic NP-hard problems.
