# 07 — Inventory, Supply Chain & Revenue Management

---

## 1. Deterministic inventory
- **EOQ** (Harris 1913): minimize `KD/Q + hQ/2`, giving `Q* = √(2KD/h)`. At the optimum, ordering cost = holding cost.
  The cost curve is **flat**: a 20% error in Q raises cost by only 1.7% (Lab 06). That robustness is why EOQ survives.
- Extensions: EPQ (finite production rate), quantity discounts (check the breakpoints), planned backorders.
- **Dynamic lot sizing (Wagner–Whitin)**: time-varying demand, solved by an `O(T²)` DP. Zero-inventory-ordering property.
  Heuristics: Silver–Meal and part-period balancing. The capacitated version is NP-hard (a MIP).

## 2. Stochastic single period: the newsvendor
- Underage cost `c_u` (lost margin) and overage cost `c_o` (unit cost minus salvage value).
- **Critical fractile**: `F(q*) = c_u / (c_u + c_o)`.
  *Proof:* the marginal unit is worth stocking iff `c_u P(D > q) ≥ c_o P(D ≤ q)`.
- With normal demand `q* = μ + zσ`. Lab 06 has fractile 0.636 and `q* = 1087`, and Monte Carlo confirms it is the maximum.
- Extensions: multiple products under a budget (Lagrangian), risk-averse newsvendor (CVaR), and the **data-driven newsvendor**
  (quantile regression on features).

## 3. Stochastic multi-period inventory
- **Base-stock policy** (no fixed cost): order up to `S`. It is optimal by convexity of the DP value function.
- **(s, S) policy** (with fixed cost K): optimal by Scarf's (1960) **K-convexity** argument. Lab 07 finds the structure
  "order when stock ≤ 1, up to 7" directly from the MDP. Lab 06 optimizes (s, S) by simulation.
- **(r, Q) continuous review**: reorder point `r = μ_L + zσ_L`, with lead-time demand mean `μ_L = μ_D·E[L]` and
  `σ_L = √(E[L]σ_D² + μ_D²·Var(L))` when the lead time `L` is random.
- Service measures: **cycle service level** (α, P(no stockout per cycle)) versus **fill rate** (β, fraction of demand met)
  using the loss function `G(z)`: `expected shortage = σ_L·G(z)`.
- **Multi-echelon**: Clark–Scarf (series systems, echelon base-stock is optimal), the guaranteed-service model
  (Graves–Willems, used in industry), METRIC for spare parts.

## 4. Supply chain design and coordination
- **Facility location / network design**: a MIP (Ch. 03). Capacitated, multi-commodity, multi-echelon. Benders is very effective.
- **Bullwhip effect**: order variance amplifies upstream. Causes are demand-signal processing, batching, price promotions and
  shortage gaming. Cures are information sharing, VMI and smaller batches.
- **Risk pooling**: `σ_pooled = √n σ` instead of `nσ`. This is why centralized warehouses need less safety stock.
- **Contracts**: wholesale-price contracts cause double marginalization. Buy-back, revenue-sharing and quantity-flexibility
  contracts coordinate the chain (Cachon's survey).
- **Sales & operations planning (S&OP)**: an aggregate production-planning LP.
- **Resilience**: time-to-survive and time-to-recover models (Simchi-Levi).

## 5. Revenue management and pricing
- **Littlewood's rule** (2 fare classes): protect `y` seats for the high fare where `P(D_high > y) = p_low/p_high`.
  It is a newsvendor in disguise.
- **EMSR-b** heuristic for many fare classes. Exact DP for nested booking limits.
- **Network RM**: the deterministic LP `max Σ pⱼxⱼ s.t. Ax ≤ c, x ≤ E[D]`. Its **bid prices** are the dual variables of the
  capacity constraints. Accept a request iff fare ≥ the sum of the bid prices of the resources it uses.
- **Choice-based RM**: customers choose among the offered products (MNL model). Assortment optimization.
- **Dynamic pricing**: Gallego–van Ryzin, an intensity-control DP. **Learning while earning**: multi-armed bandits,
  Thompson sampling.
- **Markdown optimization**, and price optimization with demand estimated by ML.

## Exercises
1. Derive the newsvendor critical fractile by differentiating `E[profit(q)]` (Leibniz rule).
2. Poisson demand with mean 4, price 10, cost 6, salvage 2: find `q*` from the CDF.
3. Prove EOQ is robust: `cost(Q)/cost(Q*) = ½(Q/Q* + Q*/Q)`.
4. Wagner–Whitin: demands [60, 100, 140, 200, 120], K = 150, h = 1. Solve the DP by hand.
5. Simulate a 4-stage beer-game supply chain with order-up-to policies and measure the bullwhip ratio.
6. Network RM with 2 legs and 3 itineraries: solve the DLP, get the bid prices, and simulate the bid-price control.

## Mastery checklist
- [ ] I can derive EOQ, the newsvendor and Littlewood's rule from first principles.
- [ ] I can explain why (s, S) is optimal and compute a good (s, S) numerically.
- [ ] I can build a network-design MIP and explain risk pooling.
- [ ] I can interpret LP duals as bid prices.
