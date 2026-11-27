"""
Lab 07 - Markov decision processes: value iteration, policy iteration, and the LP formulation.

Problem: stochastic inventory control as an MDP.
  state  = stock on hand (0..M), action = order quantity, demand ~ known pmf
  reward = revenue - ordering cost (fixed + variable) - holding cost, discount gamma.

Bellman optimality: V(s) = max_a [ r(s,a) + gamma * sum_s' P(s'|s,a) V(s') ]
  * Value iteration: contraction with modulus gamma -> geometric convergence.
  * Policy iteration: evaluate (solve linear system) + improve; converges in few iterations.
  * LP: min sum_s V(s)  s.t.  V(s) >= r(s,a) + gamma P V  for all (s,a).  Duals = occupancy measures.

Exercises:
  1. Verify the optimal policy has (s,S) structure. Change the fixed cost K to 0: what happens?
  2. Count VI iterations vs gamma in {0.9, 0.99, 0.999}. Explain with the contraction bound.
  3. Solve the average-reward version with relative value iteration.
"""
import numpy as np
from scipy.optimize import linprog

M = 15                                   # warehouse capacity
demand_pmf = np.array([0.1, 0.2, 0.3, 0.2, 0.1, 0.1])  # demand 0..5
price, unit_cost, K, hold, gamma = 8.0, 3.0, 6.0, 0.5, 0.95
S_, A_ = M + 1, M + 1

P = np.zeros((S_, A_, S_)); R = np.full((S_, A_), -np.inf)
for s in range(S_):
    for a in range(A_):
        if s + a > M:
            continue
        y = s + a; r = -(K if a > 0 else 0) - unit_cost * a - hold * y
        for d, pd in enumerate(demand_pmf):
            sold = min(d, y); r += pd * price * sold; P[s, a, y - sold] += pd
        R[s, a] = r
valid = np.isfinite(R)


def value_iteration(tol=1e-10):
    V = np.zeros(S_); it = 0
    while True:
        Q = np.where(valid, R + gamma * P @ V, -np.inf)
        Vn = Q.max(axis=1); it += 1
        if np.max(np.abs(Vn - V)) < tol * (1 - gamma) / (2 * gamma):
            return Vn, Q.argmax(axis=1), it
        V = Vn


def policy_iteration():
    pi = np.zeros(S_, dtype=int); it = 0
    while True:
        Ppi = P[np.arange(S_), pi]; Rpi = R[np.arange(S_), pi]
        V = np.linalg.solve(np.eye(S_) - gamma * Ppi, Rpi)          # policy evaluation
        Q = np.where(valid, R + gamma * P @ V, -np.inf)
        new = Q.argmax(axis=1); it += 1
        if np.array_equal(new, pi):
            return V, pi, it
        pi = new


def lp_solve():
    rows, rhs = [], []
    for s in range(S_):
        for a in range(A_):
            if valid[s, a]:  # -V(s) + gamma P V <= -r
                row = gamma * P[s, a].copy(); row[s] -= 1; rows.append(row); rhs.append(-R[s, a])
    res = linprog(np.ones(S_), A_ub=np.array(rows), b_ub=rhs, bounds=[(None, None)] * S_, method="highs")
    return res.x


if __name__ == "__main__":
    V1, pi1, k1 = value_iteration(); V2, pi2, k2 = policy_iteration(); V3 = lp_solve()
    print(f"Value iteration : {k1} iterations")
    print(f"Policy iteration: {k2} iterations")
    print("Optimal order quantity by stock level:", dict(enumerate(pi2.tolist())))
    reorder = [s for s in range(S_) if pi2[s] > 0]
    print(f"(s,S) structure: order when stock <= {max(reorder)}, order up to {set((np.arange(S_)+pi2)[reorder].tolist())}")
    assert np.allclose(V1, V2, atol=1e-6) and np.allclose(V2, V3, atol=1e-6)
    print("VI, PI and LP agree on V*. Lab 07 OK")
