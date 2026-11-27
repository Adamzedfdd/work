"""
Lab 08 - Two-stage stochastic programming: the Farmer problem (Birge & Louveaux, Ch. 1).

500 acres; plant wheat/corn/sugar beets (first stage, here-and-now), then yields are revealed
(good/average/bad = +20%/0/-20%, equally likely) and the farmer buys/sells (second stage, recourse).

Concepts computed below:
  RP   = recourse problem (extensive form / deterministic equivalent)   -> the right answer
  WS   = wait-and-see (perfect information, solve each scenario separately)
  EEV  = expected value of using the mean-value (deterministic) solution
  EVPI = WS - RP   (value of perfect information, for a max problem)
  VSS  = RP - EEV  (value of the stochastic solution: why not just plug in averages?)
Known values: RP=108,390  WS=115,406  EVPI~7,016  EEV=107,240  VSS=1,150.

Exercises:
  1. Re-solve with 3^3 = 27 scenarios (independent yields per crop) - how do RP and VSS change?
  2. Implement the L-shaped method (Benders decomposition) and match RP.
  3. Add a CVaR term to the objective (risk-averse farmer) and trace the efficient frontier.
"""
import numpy as np
from scipy.optimize import linprog

crops = ["wheat", "corn", "beets"]
plant_cost = np.array([150, 230, 260]); base_yield = np.array([2.5, 3.0, 20.0])
need = np.array([200, 240, 0]); buy_price = np.array([238, 210]); sell_price = np.array([170, 150])
beet_hi, beet_lo, quota, land = 36, 10, 6000, 500


def solve(scenarios, probs, fixed_x=None):
    """Variables: x(3) then per scenario: w_wheat, w_corn, w_beet_hi, w_beet_lo (sell), y_wheat, y_corn (buy)."""
    S = len(scenarios); nv = 3 + 6 * S
    c = np.zeros(nv); c[:3] = plant_cost
    A, b, bounds = [], [], [(0, None)] * nv
    A.append(np.r_[np.ones(3), np.zeros(6 * S)]); b.append(land)
    for k, (yf, p) in enumerate(zip(scenarios, probs)):
        o = 3 + 6 * k; yld = base_yield * yf
        c[o:o + 6] = p * np.array([-sell_price[0], -sell_price[1], -beet_hi, -beet_lo, buy_price[0], buy_price[1]])
        for crop in range(2):  # yield + bought - sold >= need
            row = np.zeros(nv); row[crop] = -yld[crop]; row[o + crop] = 1; row[o + 4 + crop] = -1
            A.append(row); b.append(-need[crop])
        row = np.zeros(nv); row[2] = -yld[2]; row[o + 2] = 1; row[o + 3] = 1; A.append(row); b.append(0)
        bounds[o + 2] = (0, quota)
    if fixed_x is not None:
        for i in range(3):
            bounds[i] = (fixed_x[i], fixed_x[i])
    r = linprog(c, A_ub=np.array(A), b_ub=b, bounds=bounds, method="highs")
    return -r.fun, r.x[:3]


if __name__ == "__main__":
    scen = [1.2, 1.0, 0.8]; pr = [1 / 3] * 3
    RP, x_rp = solve(scen, pr)
    WS = sum(p * solve([s], [1])[0] for s, p in zip(scen, pr))
    _, x_ev = solve([1.0], [1])
    EEV, _ = solve(scen, pr, fixed_x=x_ev)
    print("Stochastic solution (acres):", {k: round(float(v), 1) for k, v in zip(crops, x_rp)})
    print("Mean-value solution (acres):", {k: round(float(v), 1) for k, v in zip(crops, x_ev)})
    print(f"RP={RP:,.0f}  WS={WS:,.0f}  EEV={EEV:,.0f}  EVPI={WS-RP:,.0f}  VSS={RP-EEV:,.0f}")
    assert abs(RP - 108390) < 1 and abs(EEV - 107240) < 1
    print("Lab 08 OK")
