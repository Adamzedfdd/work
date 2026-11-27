"""
Lab 06 - Inventory theory: EOQ, newsvendor (critical fractile), and an (s,S) policy by simulation.

EOQ:        Q* = sqrt(2 K D / h)            cost(Q) = K D/Q + h Q/2  (flat near optimum!)
Newsvendor: order q* = F^{-1}( cu / (cu + co) ),  cu = price - cost (underage), co = cost - salvage
(s,S):      when inventory position drops below s, order up to S  - optimal for many
            periodic-review problems with fixed ordering cost (Scarf, 1960).

Exercises:
  1. Show the EOQ cost is within 2% of optimal if Q is off by +/-20% (robustness of EOQ).
  2. Newsvendor with Poisson demand: compute q* exactly from the CDF.
  3. Grid-search (s,S) with lead time L=2 and compare to the (s,Q) approximation s ~ mu_L + z sigma_L.
"""
import math
import random
import statistics as st
from scipy.stats import norm


def eoq(K, D, h):
    q = math.sqrt(2 * K * D / h); return q, K * D / q + h * q / 2


def newsvendor_normal(mu, sigma, price, cost, salvage):
    cu, co = price - cost, cost - salvage
    ratio = cu / (cu + co)
    return mu + sigma * norm.ppf(ratio), ratio


def expected_profit_mc(q, mu, sigma, price, cost, salvage, n=200_000, seed=0):
    rng = random.Random(seed); tot = 0.0
    for _ in range(n):
        d = max(0.0, rng.gauss(mu, sigma)); sold = min(d, q)
        tot += price * sold + salvage * (q - sold) - cost * q
    return tot / n


def simulate_sS(s, S, mean_d=20, K=64, h=1.0, p=9.0, periods=20_000, seed=1):
    """Periodic review, zero lead time, Poisson demand, lost-sales penalty p per unit."""
    rng = random.Random(seed); inv = S; cost = 0.0
    for _ in range(periods):
        if inv < s:
            cost += K; inv = S
        # Poisson demand via inversion
        d, prob, u = 0, math.exp(-mean_d), rng.random(); F = prob
        while u > F:
            d += 1; prob *= mean_d / d; F += prob
        short = max(0, d - inv); inv = max(0, inv - d)
        cost += h * inv + p * short
    return cost / periods


if __name__ == "__main__":
    q, c = eoq(K=100, D=12_000, h=2.4)
    off = (100 * 12000 / (1.2 * q) + 2.4 * 1.2 * q / 2) / c - 1
    print(f"EOQ: Q*={q:.1f}, annual cost={c:.1f}; ordering 20% too much costs only {100*off:.2f}% more")

    qs, ratio = newsvendor_normal(mu=1000, sigma=250, price=12, cost=5, salvage=1)
    print(f"Newsvendor: critical fractile={ratio:.3f}, q*={qs:.1f}")
    best = expected_profit_mc(qs, 1000, 250, 12, 5, 1)
    for q_try in (qs - 150, qs, qs + 150):
        print(f"   q={q_try:7.1f}  E[profit]~{expected_profit_mc(q_try,1000,250,12,5,1):9.1f}")
    assert best >= expected_profit_mc(qs - 150, 1000, 250, 12, 5, 1)
    assert best >= expected_profit_mc(qs + 150, 1000, 250, 12, 5, 1)

    grid = [(simulate_sS(s, S, periods=4000), s, S) for s in range(10, 31, 2) for S in range(s + 10, s + 61, 5)]
    cost, s, S = min(grid)
    print(f"Best (s,S) by simulation-optimization grid search: s={s}, S={S}, avg cost/period={cost:.2f}")
    print("Lab 06 OK")
