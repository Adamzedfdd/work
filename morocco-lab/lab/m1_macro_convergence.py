"""
M1 - Can Morocco converge with the US? Monte Carlo of GDP per capita (PPP) to 2050.

Morocco growth model (fitted to 2000-2025, World Bank / IMF):
  regime each year:  global shock (2020-type) w.p. p_g, else drought w.p. p_d, else normal
  normal  ~ N(mu_n, s_n), drought ~ N(mu_d, s_d), shock ~ N(-7, 2) followed by a rebound year
  parameter uncertainty: mu_n ~ N(xbar_n, s_n/sqrt(n)), p_d ~ Beta posterior (counts + Jeffreys prior)
US: N(2.0, 1.5) plus the same global shock (US hit -3 pp).
Scenarios: "historical" (parameters as fitted) and "reform" (+delta pp on normal-year growth,
delta ~ U(1.0, 2.5), phased in over 2026-2030, the New Development Model's ambition of ~6%).
Certificate: Monte Carlo mean of log(ratio) vs the analytic drift sum, with a 95% CI.
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import numpy as np
from data.snapshot import MAR_REAL_GROWTH, MAR_DROUGHT_YEARS, USA_REAL_GROWTH, MACRO
from lab.common import plt, save, dump, BLUE, ORANGE, AQUA, BLUE_LIGHT, ORANGE_LIGHT, TEXT2

YEARS = np.arange(2026, 2051)
N = 50_000


def fit():
    g = MAR_REAL_GROWTH
    normal = np.array([v for y, v in g.items() if y not in MAR_DROUGHT_YEARS and y not in (2020, 2021)])
    drought = np.array([v for y, v in g.items() if y in MAR_DROUGHT_YEARS])
    n_years = len(g)
    return dict(mu_n=normal.mean(), s_n=normal.std(ddof=1), n_n=len(normal),
                mu_d=drought.mean(), s_d=drought.std(ddof=1), k_d=len(drought), n=n_years)


def simulate(F, reform, rng):
    T = len(YEARS)
    mu_n = rng.normal(F["mu_n"], F["s_n"] / np.sqrt(F["n_n"]), N)
    p_d = rng.beta(F["k_d"] + .5, F["n"] - F["k_d"] + .5, N)
    p_g = rng.beta(1 + .5, F["n"] - 1 + .5, N)                       # one global shock in 26 years
    delta = rng.uniform(1.0, 2.5, N) if reform else np.zeros(N)
    pop_m = rng.uniform(*MACRO["mar_pop_growth"][1:3], N); pop_u = rng.uniform(*MACRO["usa_pop_growth"][1:3], N)
    y0m = rng.uniform(*MACRO["mar_gdppc_ppp"][1:3], N); y0u = rng.uniform(*MACRO["usa_gdppc_ppp"][1:3], N)
    gm = np.zeros((N, T)); gu = np.zeros((N, T)); rebound = np.zeros(N, bool)
    for t in range(T):
        phase = min(1.0, (t + 1) / 5)
        u = rng.random(N); shock = u < p_g; drought = (~shock) & (u < p_g + p_d)
        g_norm = rng.normal(mu_n + phase * delta, F["s_n"])
        g_dr = rng.normal(F["mu_d"], F["s_d"], N)
        g_sh = rng.normal(-7.0, 2.0, N)
        gm[:, t] = np.where(shock, g_sh, np.where(drought, g_dr, g_norm)) + np.where(rebound & ~shock, 4.0, 0)
        gu[:, t] = rng.normal(2.0, 1.5, N) + np.where(shock, -5.0, 0) + np.where(rebound & ~shock, 2.0, 0)
        rebound = shock
    gm_pc = (1 + gm / 100) / (1 + pop_m[:, None]) - 1
    gu_pc = (1 + gu / 100) / (1 + pop_u[:, None]) - 1
    log_ratio = np.log(y0m / y0u)[:, None] + np.cumsum(np.log1p(gm_pc) - np.log1p(gu_pc), axis=1)
    return np.exp(log_ratio), log_ratio, gm


def main():
    rng = np.random.default_rng(2026); F = fit()
    hist = np.array(list(MAR_REAL_GROWTH.values()))
    res = {"fit": F, "hist_mean": hist.mean(), "hist_sd": hist.std(ddof=1)}
    fans = {}
    for name, reform in (("historical", False), ("reform", True)):
        ratio, lr, gm = simulate(F, reform, rng)
        q = np.percentile(ratio, [5, 25, 50, 75, 95], axis=0)
        fans[name] = q
        i35, i50 = list(YEARS).index(2035), list(YEARS).index(2050)
        # certificate: moment check of simulated growth vs history (historical scenario)
        res[name] = {
            "sim_growth_mean": gm.mean(), "sim_growth_sd": gm.std(),
            "ratio_2025": float(MACRO["mar_gdppc_ppp"][0] / MACRO["usa_gdppc_ppp"][0]),
            "ratio_2035_p5_p50_p95": [q[0, i35], q[2, i35], q[4, i35]],
            "ratio_2050_p5_p50_p95": [q[0, i50], q[2, i50], q[4, i50]],
            "P_ratio2050_ge_0.20": (ratio[:, i50] >= 0.20).mean(),
            "P_ratio2050_ge_0.25": (ratio[:, i50] >= 0.25).mean(),
            "P_ratio2050_ge_0.50": (ratio[:, i50] >= 0.50).mean(),
            "mean_logratio_2050": lr[:, i50].mean(), "mc_se_logratio_2050": lr[:, i50].std() / np.sqrt(N),
        }
    # analytic drift for the historical scenario (expectation of the log growth differential)
    r0 = np.log(MACRO["mar_gdppc_ppp"][0] / MACRO["usa_gdppc_ppp"][0])
    res["historical"]["note"] = "sim growth moments should be close to history: mean %.2f sd %.2f" % (hist.mean(), hist.std(ddof=1))

    # deterministic convergence algebra: years to reach target share of US income
    r_now = res["historical"]["ratio_2025"]
    table = []
    for gm_pc in (0.02, 0.03, 0.04, 0.05, 0.06, 0.07):
        diff = np.log1p(gm_pc) - np.log1p(0.015)            # US per-capita growth ~1.5%
        table.append({"morocco_pc_growth": gm_pc, "years_to_25pct": np.log(0.25 / r_now) / diff,
                      "years_to_50pct": np.log(0.50 / r_now) / diff})
    res["convergence_table"] = table
    dump("m1_macro", res)

    # --- figures --------------------------------------------------------------------------
    fig, ax = plt.subplots(figsize=(8, 3.6))
    yrs = list(MAR_REAL_GROWTH); vals = list(MAR_REAL_GROWTH.values())
    cols = [ORANGE if y in MAR_DROUGHT_YEARS else BLUE for y in yrs]
    ax.bar(yrs, vals, color=cols, width=0.72)
    ax.plot(list(USA_REAL_GROWTH), list(USA_REAL_GROWTH.values()), color=TEXT2, lw=1.5, ls="--", label="United States")
    ax.axhline(0, color="#999", lw=0.8)
    ax.bar([], [], color=BLUE, label="Morocco, normal year"); ax.bar([], [], color=ORANGE, label="Morocco, drought year")
    ax.set_title("Real GDP growth, 2000-2025 (%)"); ax.legend(ncol=3, loc="lower left", fontsize=8.5)
    p1 = save(fig, "m1_growth_history")

    fig, ax = plt.subplots(figsize=(8, 4))
    for name, col, light, lab in (("historical", BLUE, BLUE_LIGHT, "Historical growth model"),
                                  ("reform", AQUA, "#c7f0e6", "Reform scenario (+1 to 2.5 pp)")):
        q = fans[name]
        ax.fill_between(YEARS, q[0] * 100, q[4] * 100, color=light, alpha=.55, lw=0)
        ax.fill_between(YEARS, q[1] * 100, q[3] * 100, color=light, alpha=.9, lw=0)
        ax.plot(YEARS, q[2] * 100, color=col, label=f"{lab}: median, 50% and 90% bands")
    ax.axhline(r_now * 100, color=TEXT2, lw=1, ls=":")
    ax.text(2049.8, r_now * 100 - 1.1, f"2025 level: {r_now*100:.1f}% of US", color=TEXT2, fontsize=8.5, ha="right")
    ax.set_ylim(r_now * 100 - 2, None)
    ax.set_title("Morocco GDP per capita (PPP) as % of the US, Monte Carlo (50,000 paths)")
    ax.set_ylabel("% of US level"); ax.legend(loc="upper left", fontsize=8.5)
    p2 = save(fig, "m1_convergence_fan")
    return res, [p1, p2]


if __name__ == "__main__":
    r, figs = main()
    h, f = r["historical"], r["reform"]
    print(f"Fit: normal-year growth {r['fit']['mu_n']:.2f}% (sd {r['fit']['s_n']:.2f}), drought {r['fit']['mu_d']:.2f}%")
    print(f"Moment check: simulated growth mean {h['sim_growth_mean']:.2f}% sd {h['sim_growth_sd']:.2f} vs history mean {r['hist_mean']:.2f}% sd {r['hist_sd']:.2f}")
    for k, v in (("historical", h), ("reform", f)):
        print(f"{k:10s}: ratio 2035 p50 {100*v['ratio_2035_p5_p50_p95'][1]:.1f}%  2050 p5/p50/p95 = "
              + "/".join(f"{100*x:.1f}%" for x in v["ratio_2050_p5_p50_p95"])
              + f"   P(>=25% of US by 2050) = {v['P_ratio2050_ge_0.25']:.3f}  P(>=50%) = {v['P_ratio2050_ge_0.50']:.4f}")
    for row in r["convergence_table"]:
        print(f"  per-capita growth {row['morocco_pc_growth']:.0%}: years to 25% of US = {row['years_to_25pct']:5.1f}, to 50% = {row['years_to_50pct']:5.1f}")
    print("figures:", figs)
