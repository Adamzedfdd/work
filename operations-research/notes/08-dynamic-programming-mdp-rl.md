# 08 — Dynamic Programming, Markov Decision Processes & Reinforcement Learning

Bellman's principle of optimality: *an optimal policy has the property that, whatever the initial state and decision,
the remaining decisions must be optimal with respect to the state that results.*

---

## 1. Deterministic DP
- State, stage, decision, transition, value function. **Bellman recursion**: `V_t(s) = min_a [c(s,a) + V_{t+1}(f(s,a))]`.
- Classics: shortest path in a DAG, knapsack (Lab 02), longest common subsequence, equipment replacement,
  resource allocation, Wagner–Whitin lot sizing.
- **Curse of dimensionality**: the state space grows exponentially with the state dimension.

## 2. Markov decision processes
Tuple `(S, A, P, r, γ)`. Policies may be history-dependent and randomized, but for discounted infinite-horizon MDPs
a **stationary deterministic** policy is optimal.

**Bellman optimality**: `V*(s) = max_a [r(s,a) + γ Σ_{s'} P(s'|s,a) V*(s')]`, written `V* = T V*`.

| Method | How | Convergence |
|---|---|---|
| **Value iteration** | `V_{k+1} = TV_k` | `T` is a γ-contraction in sup-norm, so geometric. Lab 07: 556 iterations at γ = 0.95 |
| **Policy iteration** | Evaluate `(I − γP_π)V = r_π`, then act greedily | Finite and very fast. Lab 07: 6 iterations |
| Modified PI | Partial evaluation | In between |
| **LP formulation** | `min Σ V(s)  s.t. V(s) ≥ r(s,a) + γP V` | Polynomial. Duals are discounted state–action occupancy measures |

- Stopping rule: `‖V_{k+1} − V_k‖ < ε(1−γ)/(2γ)` guarantees the greedy policy is ε-optimal (used in Lab 07).
- **Average-reward MDPs**: relative value iteration, unichain conditions.
- **Structural results**: monotone policies via supermodularity (Topkis), threshold policies, (s, S) (Lab 07).
  These are often the most valuable *insights* for practice.
- **Optimal stopping**: the secretary problem (stop after observing n/e candidates), American options, asset selling.
- **POMDPs**: partially observed, with a belief-state MDP. Used in maintenance and medical decisions.

## 3. Approximate dynamic programming (ADP) and RL
When the state space is too big, approximate `V` or `Q`.
- **Powell's four classes of policies**: PFA (policy function approximations), CFA (cost function approximations, e.g. a
  deterministic lookahead with buffers), VFA (value function approximations), DLA (direct lookahead / MPC / stochastic
  lookahead). Most real-world policies are CFAs or DLAs.
- **Value function approximation**: linear in basis functions, or neural networks. **Fitted value/Q iteration.**
- **Post-decision state** formulation (Powell): removes the expectation from inside the max.
- **Approximate LP** (de Farias & Van Roy). **Lagrangian relaxation** of weakly coupled MDPs (Whittle index for restless bandits).

**Reinforcement learning** (model-free):
- TD(0): `V(s) ← V(s) + α[r + γV(s') − V(s)]`. **Q-learning** (off-policy) and SARSA (on-policy).
  Robbins–Monro step-size conditions `Σα = ∞, Σα² < ∞`.
- **Deep RL**: DQN (experience replay, target networks), policy gradient (REINFORCE), actor–critic,
  **PPO** (widely used), SAC. AlphaZero is MCTS plus networks.
- **Bandits**: the exploration–exploitation trade-off. ε-greedy, UCB (regret `O(log T)`), Thompson sampling. Gittins index.
- OR uses of RL: dynamic pricing, ride-hailing dispatch, inventory, job-shop dispatching rules, and learning branching rules in MIP (Ch. 13).
- **Honest assessment**: on structured OR problems, a well-tuned DLA/CFA, or an exact DP for small instances, often beats
  deep RL. Always benchmark against a strong OR baseline.

## 4. Optimal control (the continuous-time view)
The **Hamilton–Jacobi–Bellman** PDE `0 = min_u [c(x,u) + ∇V·f(x,u)]` (plus `½tr(σσᵀ∇²V)` in the stochastic case),
and the **Pontryagin maximum principle**. **LQR** (linear dynamics, quadratic cost) has a closed-form solution through
the Riccati equation. Model predictive control (MPC) is a rolling-horizon DLA.

## Exercises
1. Prove that the Bellman operator is a γ-contraction in the sup-norm.
2. Lab 07 Ex. 2: count VI iterations against γ ∈ {0.9, 0.99, 0.999} and match them to the bound `log(ε)/log(γ)`.
3. Lab 07 Ex. 1: set K = 0 and show the optimal policy becomes base-stock.
4. Solve the secretary problem by DP for n = 20 and compare with the 1/e rule.
5. Implement tabular Q-learning on the Lab 07 MDP (simulate transitions) and compare the learned policy with the optimum.
6. Implement UCB1 and Thompson sampling on a 5-armed Bernoulli bandit and plot regret.

## Mastery checklist
- [ ] I can formulate any sequential decision problem as an MDP: state, action, transition, reward.
- [ ] I can solve MDPs by VI, PI and LP, and prove VI converges.
- [ ] I can recognize when structural results (thresholds, monotonicity) apply.
- [ ] I know Powell's four policy classes and when RL is worth it.
