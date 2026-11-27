"""
M2b - Precompute the full allocation grid for the interactive allocator.

Every split of the MAD 1.3bn budget in steps of MAD 0.13bn (286 splits) is simulated on the same
3,000 parameter scenarios with common random numbers (the same setup as the optimizer's grid stage).
Output: results/m2_grid.json with mean scale-ups 2035 and its 95% CI, P(unicorn by 2030/2035),
median funding raised in 2030 and median startups alive in 2030, plus the rank of each split.
"""
import sys, pathlib, json
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import numpy as np
from lab.ecosystem_sim import draw_params, simulate
from lab.m2_policy_optimization import simplex_grid, B
from lab.common import dump


def main():
    P = draw_params(3000, np.random.default_rng(7))
    G = simplex_grid(10)
    rows = []
    for x in G:
        o = simulate(P, x, rng=np.random.default_rng(11))
        v = o["scaleups"][:, -1]
        units = np.rint(x / (B / 10)).astype(int)
        rows.append({"key": "-".join(map(str, units)), "fund_u": int(units[0]), "build_u": int(units[1]),
                     "talent_u": int(units[2]), "market_u": int(units[3]),
                     "e_scaleups": round(float(v.mean()), 3), "ci95": round(float(1.96 * v.std(ddof=1) / np.sqrt(len(v))), 3),
                     "p_unicorn_2030_pct": round(100 * float((o["unicorns"][:, 4] > .5).mean()), 1),
                     "p_unicorn_2035_pct": round(100 * float((o["unicorns"][:, -1] > .5).mean()), 1),
                     "raised_2030_p50": round(float(np.median(o["raised"][:, 4])), 1),
                     "alive_2030_p50": int(np.median(o["alive"][:, 4]))})
    order = sorted(range(len(rows)), key=lambda i: -rows[i]["e_scaleups"])
    for r, i in enumerate(order):
        rows[i]["rank"] = r + 1
    dump("m2_grid", rows)
    return rows


if __name__ == "__main__":
    rows = main()
    best = min(rows, key=lambda r: r["rank"])
    print(len(rows), "splits; best", best)
