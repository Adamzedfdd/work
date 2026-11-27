"""
M2 - Optimal allocation of Morocco's startup budget (Digital Morocco 2030: MAD 1.3bn, 2026-2030).

Decision  x in R^4_+, sum x = B (MAD bn): FUND, BUILD, TALENT, MARKET  (see lab/ecosystem_sim.py)
Objective max E[ scale-ups in 2035 ]  (companies at Series B+ or unicorn), risk via CVaR_10%
Method    simulation optimization with common random numbers (CRN):
          1) exhaustive grid on the simplex (step B/10, 286 points) with S scenarios
          2) local refinement (step B/40) around the incumbent
          3) independent re-evaluation of finalists on fresh scenarios (no optimizer's curse),
             paired 95% confidence intervals for differences between plans
Extras    budget shadow price (value of an extra MAD 1bn), EVPI on policy elasticities
          (how much is learning "what works" worth), and conditional optimal plans by elasticity.
"""
import sys, pathlib, itertools
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import numpy as np
from lab.ecosystem_sim import draw_params, simulate, LEVERS, YEARS
from lab.common import plt, save, dump, BLUE, ORANGE, AQUA, YELLOW, TEXT2, BLUE_LIGHT

B = 1.3


def simplex_grid(steps, budget=B):
    pts = [np.array(c) * budget / steps for c in itertools.product(range(steps + 1), repeat=4) if sum(c) == steps]
    return np.array(pts)


def evaluate(P, X, seed, mode="stochastic"):
    """Return matrix V[k, s] of scale-ups 2035 for allocation k and scenario s (CRN via fixed seed)."""
    return np.array([simulate(P, x, rng=np.random.default_rng(seed), mode=mode)["scaleups"][:, -1] for x in X])


def paired_ci(a, b):
    d = a - b
    return d.mean(), 1.96 * d.std(ddof=1) / np.sqrt(len(d))


def cvar(v, alpha=0.10):
    k = max(1, int(alpha * len(v)))
    return np.sort(v)[:k].mean()


def main():
    rng = np.random.default_rng(7)
    P = draw_params(3000, rng)
    G = simplex_grid(10)
    V = evaluate(P, G, seed=11)
    best = G[V.mean(1).argmax()]
    # local refinement around incumbent
    fine = simplex_grid(40)
    near = fine[np.abs(fine - best).max(1) <= B / 10 + 1e-9]
    Vn = evaluate(P, near, seed=11)
    best = near[Vn.mean(1).argmax()]

    # independent validation on fresh scenarios
    Pv = draw_params(20000, np.random.default_rng(99))
    plans = {
        "No programme": np.zeros(4),
        "Stylized current split": np.array([0.25, 0.75, 0.15, 0.15]),   # ~MAD 750M venture building
        "Equal split": np.full(4, B / 4),
        "Optimized (this lab)": best,
    }
    out = {k: simulate(Pv, x, rng=np.random.default_rng(5)) for k, x in plans.items()}
    summary = {}
    for k, o in out.items():
        v = o["scaleups"][:, -1]
        summary[k] = {"x": plans[k].round(3).tolist(), "E_scaleups_2035": v.mean(),
                      "ci95": 1.96 * v.std(ddof=1) / np.sqrt(len(v)), "CVaR25": cvar(v, 0.25), "P_scaleups_ge_5": (v >= 5).mean(),
                      "P_raised2030_ge_target": (o["raised"][:, 4] >= 7000 / 9.3).mean(),
                      "P_unicorn_by_2030": (o["unicorns"][:, YEARS.tolist().index(2030)] > .5).mean(),
                      "P_unicorn_by_2035": (o["unicorns"][:, -1] > .5).mean(),
                      "raised_2030_p50": np.median(o["raised"][:, 4]), "raised_2035_p50": np.median(o["raised"][:, -1]),
                      "alive_2030_p50": np.median(o["alive"][:, 4])}
    base = out["Optimized (this lab)"]["scaleups"][:, -1]
    for k in plans:
        m, h = paired_ci(base, out[k]["scaleups"][:, -1])
        summary[k]["optimized_minus_this"] = [m, h]

    # budget shadow price: optimal value as a function of the budget (fluid grid for speed, then stochastic check)
    frontier = []
    for budget in (0.0, 0.65, 1.3, 2.6, 3.9):
        if budget == 0:
            v = simulate(Pv, np.zeros(4), rng=np.random.default_rng(5))["scaleups"][:, -1].mean(); xb = np.zeros(4)
        else:
            Gb = simplex_grid(10, budget); Vb = evaluate(P, Gb, seed=11); xb = Gb[Vb.mean(1).argmax()]
            v = simulate(Pv, xb, rng=np.random.default_rng(5))["scaleups"][:, -1].mean()
        frontier.append({"budget_mad_bn": budget, "x": xb.round(3).tolist(), "E_scaleups": v})

    # EVPI on elasticities (fluid model, exact per-scenario optimum over the grid)
    Vf = evaluate(P, G, seed=11, mode="fluid")
    evpi = Vf.max(0).mean() - Vf.mean(1).max()
    # conditional optima: which lever wins if we knew the elasticity was low / high
    cond = {}
    for lev, key in zip(LEVERS, ("a_fund", "a_build", "a_talent", "a_market")):
        a = P[key]; lo, hi = a <= np.quantile(a, 1 / 3), a >= np.quantile(a, 2 / 3)
        cond[lev] = {"x_if_low": G[V[:, lo].mean(1).argmax()].round(3).tolist(),
                     "x_if_high": G[V[:, hi].mean(1).argmax()].round(3).tolist()}
    # one-at-a-time marginal values at the optimum (finite differences on MAD 0.1bn, CRN)
    marg = {}
    v0 = simulate(Pv, best, rng=np.random.default_rng(5))["scaleups"][:, -1]
    for i, lev in enumerate(LEVERS):
        x1 = best.copy(); x1[i] += 0.1
        v1 = simulate(Pv, x1, rng=np.random.default_rng(5))["scaleups"][:, -1]
        marg[lev] = list(paired_ci(v1, v0))

    res = {"best_x": best.round(3).tolist(), "levers": LEVERS, "plans": summary, "frontier": frontier,
           "evpi_scaleups": evpi, "fluid_best_value": Vf.mean(1).max(), "conditional_optima": cond,
           "marginal_per_0.1bn": marg, "grid_points": len(G) + len(near), "scenarios_opt": 3000, "scenarios_val": 20000}
    fan = {k: np.percentile(o["raised"], [5, 25, 50, 75, 95], axis=0).tolist() for k, o in out.items()}
    res["raised_fan"] = fan
    dump("m2_policy", res)

    # --- figures ------------------------------------------------------------------------------
    fig, ax = plt.subplots(figsize=(8, 3.6))
    names = list(summary); vals = [summary[k]["E_scaleups_2035"] for k in names]; errs = [summary[k]["ci95"] for k in names]
    cols = [TEXT2, ORANGE, YELLOW, BLUE]
    ax.barh(names, vals, xerr=errs, color=cols, height=0.55, error_kw={"lw": 1, "ecolor": "#555"})
    for i, v in enumerate(vals):
        ax.text(v + max(vals) * 0.02 + errs[i], i, f"{v:.2f}", va="center", fontsize=9)
    ax.set_xlabel("Expected companies at Series B+ in 2035 (95% CI)"); ax.invert_yaxis()
    ax.set_title("Same MAD 1.3bn, different splits: expected scale-ups in 2035")
    p1 = save(fig, "m2_plans")

    fig, ax = plt.subplots(figsize=(8, 4))
    for k, col in (("No programme", TEXT2), ("Optimized (this lab)", BLUE)):
        q = np.array(fan[k])
        ax.fill_between(YEARS, q[0], q[4], color=BLUE_LIGHT if col == BLUE else "#eeeeee", alpha=.6, lw=0)
        ax.plot(YEARS, q[2], color=col, label=f"{k}: median, 90% band")
    target = 7000 / 9.3
    ax.axhline(target, color=ORANGE, lw=1.5, ls="--", label="Digital Morocco 2030 target (MAD 7bn, about $750M)")
    ax.set_yscale("log"); ax.set_ylabel("$M raised per year (log scale)")
    from matplotlib.ticker import FixedLocator, FuncFormatter, NullLocator
    ax.yaxis.set_major_locator(FixedLocator([50, 100, 200, 400, 800])); ax.yaxis.set_minor_locator(NullLocator())
    ax.yaxis.set_major_formatter(FuncFormatter(lambda v, _: f"${v:.0f}M"))
    q = np.array(fan["Optimized (this lab)"])
    ax.annotate("programme ends:\nfunding cliff", (2031, q[2][5]), xytext=(2032.3, 62), fontsize=8.5, color=TEXT2,
                arrowprops={"arrowstyle": "-", "color": TEXT2, "lw": 0.8})
    ax.set_title("Startup funding raised per year: Monte Carlo fan (20,000 scenarios)"); ax.legend(fontsize=8.5, loc="upper left", bbox_to_anchor=(0, 0.93))
    ax.set_ylim(35, 1000)
    p2 = save(fig, "m2_funding_fan")

    fig, ax = plt.subplots(figsize=(8, 3.4))
    b = [f["budget_mad_bn"] for f in frontier]; e = [f["E_scaleups"] for f in frontier]
    ax.plot(b, e, color=BLUE, marker="o", ms=7)
    for bb, ee in zip(b, e):
        ax.annotate(f"{ee:.1f}", (bb, ee), textcoords="offset points", xytext=(0, 8), ha="center", fontsize=9)
    ax.set_xlabel("Startup budget 2026-2030 (MAD bn), optimally allocated"); ax.set_ylabel("E[scale-ups 2035]")
    ax.set_title("Diminishing returns: value of the budget")
    p3 = save(fig, "m2_budget_frontier")
    return res, [p1, p2, p3]


if __name__ == "__main__":
    r, figs = main()
    print("Optimized split (MAD bn):", dict(zip(r["levers"], r["best_x"])))
    for k, s in r["plans"].items():
        d = s["optimized_minus_this"]
        print(f"{k:24s} E[scaleups'35]={s['E_scaleups_2035']:.2f}+/-{s['ci95']:.2f}  CVaR25={s['CVaR25']:.2f}  P(>=5)={s['P_scaleups_ge_5']:.3f}  P($750M by 2030)={s['P_raised2030_ge_target']:.4f}  "
              f"P(unicorn<=2030)={s['P_unicorn_by_2030']:.3f}  P(unicorn<=2035)={s['P_unicorn_by_2035']:.3f}  "
              f"raised'30 p50=${s['raised_2030_p50']:.0f}M  gain of optimized={d[0]:+.2f}+/-{d[1]:.2f}")
    print("Budget frontier:", [(f["budget_mad_bn"], round(f["E_scaleups"], 2), f["x"]) for f in r["frontier"]])
    print(f"EVPI on elasticities (fluid): {r['evpi_scaleups']:.3f} scale-ups  (fluid optimum {r['fluid_best_value']:.2f})")
    print("Marginal value of +MAD 0.1bn per lever at optimum:", {k: f"{v[0]:+.3f}+/-{v[1]:.3f}" for k, v in r["marginal_per_0.1bn"].items()})
    print("Conditional optima:", r["conditional_optima"])
    print("figures:", figs)
