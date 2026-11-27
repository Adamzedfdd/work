"""
M3 - Morocco vs the United States: the gap in numbers, and the growth math to close it.

Metrics (2025): VC per capita, VC as % of GDP, R&D % of GDP, GDP per capita (PPP).
Catch-up algebra: to reach a fraction f of US VC intensity (VC/GDP) by year T, Moroccan VC must grow at
  CAGR = (f * I_US * GDP_MAR(T) / VC_MAR(2025))^(1/(T-2025)) - 1,   GDP_MAR(T) = GDP_MAR(2025) * (1+g_nom)^(T-2025)
Monte Carlo over the uncertain inputs (VC measurement scope, GDP level, nominal growth).
Benchmark: the UM6P count ($108M) vs Partech's narrower count ($80M) is itself a 26% measurement gap.
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import numpy as np
from data.snapshot import MACRO, VC, MAR_STAGES_2025
from lab.common import plt, save, dump, BLUE, ORANGE, AQUA, TEXT2


def main():
    m, v = MACRO, VC
    us_vc = v["usa_2025_usd_bn"][0] * 1e3; ma_vc = v["mar_2025_usd_m"][0]          # $M
    us_gdp = m["usa_gdp_usd_bn"][0] * 1e3; ma_gdp = m["mar_gdp_usd_bn"][0] * 1e3
    us_pop = m["usa_pop_m"][0]; ma_pop = m["mar_pop_m"][0]
    metrics = {
        "VC per capita ($)": (ma_vc / ma_pop, us_vc / us_pop),
        "VC as % of GDP": (100 * ma_vc / ma_gdp, 100 * us_vc / us_gdp),
        "R&D as % of GDP": (100 * m["mar_rd_gdp"][0], 100 * m["usa_rd_gdp"][0]),
        "GDP per capita, PPP ($)": (m["mar_gdppc_ppp"][0], m["usa_gdppc_ppp"][0]),
        "VC deals per million people": (v["mar_2025_rounds"][0] / ma_pop, v["usa_2025_deals"][0] / us_pop),
    }
    rows = [{"metric": k, "morocco": a, "usa": b, "morocco_pct_of_us": 100 * a / b} for k, (a, b) in metrics.items()]

    rng = np.random.default_rng(3); N = 100_000
    vc0 = rng.uniform(v["mar_2025_usd_m"][1], v["mar_2025_usd_m"][2], N)
    gdp0 = rng.uniform(*m["mar_gdp_usd_bn"][1:3], N) * 1e3
    g_nom = rng.normal(0.065, 0.015, N)                     # real ~4.5% + inflation ~2%
    I_us = us_vc / us_gdp
    req = {}
    for f in (0.10, 0.25, 0.50, 1.00):
        req[f] = {}
        for T in (2030, 2035, 2040):
            n = T - 2025
            cagr = (f * I_us * gdp0 * (1 + g_nom) ** n / vc0) ** (1 / n) - 1
            req[f][T] = np.percentile(cagr, [5, 50, 95]).tolist()
    target_2030 = 7000 / m["mad_per_usd"][0]
    cagr_target = (target_2030 / ma_vc) ** (1 / 5) - 1
    res = {"rows": rows, "required_cagr": {str(k): {str(t): q for t, q in d.items()} for k, d in req.items()},
           "us_vc_intensity_pct": 100 * I_us, "dm2030_funding_target_usd_m": target_2030, "cagr_to_dm2030_target": cagr_target,
           "historical_cagr_2024_2025_um6p": v["mar_2025_usd_m"][0] / v["mar_2024_usd_m"][0] - 1}
    dump("m3_gap", res)

    fig, ax = plt.subplots(figsize=(8, 3.4))
    names = [r["metric"] for r in rows]; pct = [r["morocco_pct_of_us"] for r in rows]
    ax.barh(names, pct, color=BLUE, height=0.55); ax.set_xscale("log"); ax.invert_yaxis()
    ax.axvline(100, color=TEXT2, lw=1, ls=":"); ax.text(100, -0.7, " US = 100", color=TEXT2, fontsize=8.5)
    for i, p in enumerate(pct):
        ax.text(p * 1.15, i, f"{p:.2g}%", va="center", fontsize=9)
    ax.set_xlabel("Morocco as % of the US level (log scale)"); ax.set_xlim(0.1, 300)
    from matplotlib.ticker import FixedLocator, FuncFormatter, NullLocator
    ax.xaxis.set_major_locator(FixedLocator([0.1, 1, 10, 100])); ax.xaxis.set_minor_locator(NullLocator())
    ax.xaxis.set_major_formatter(FuncFormatter(lambda v, _: f"{v:g}%"))
    ax.set_title("Where Morocco stands vs the US, 2025")
    p1 = save(fig, "m3_gap_bars")

    fig, ax = plt.subplots(figsize=(8, 3.4))
    st = list(MAR_STAGES_2025); counts = [MAR_STAGES_2025[s][0] for s in st]; usd = [MAR_STAGES_2025[s][1] for s in st]
    bars = ax.bar(st, counts, color=[BLUE] * 4 + [ORANGE], width=0.6)
    for b_, c, u in zip(bars, counts, usd):
        ax.text(b_.get_x() + b_.get_width() / 2, c + 0.4, f"{c} rounds\n${u:.1f}M" if c else "0 rounds\n(the gap)", ha="center", fontsize=8.5)
    ax.set_ylabel("Rounds in 2025"); ax.set_ylim(0, 23)
    ax.set_title("Morocco's 2025 funding funnel: no public Series B (UM6P report)")
    p2 = save(fig, "m3_stage_funnel")
    return res, [p1, p2]


if __name__ == "__main__":
    r, figs = main()
    for row in r["rows"]:
        print(f"{row['metric']:30s} Morocco {row['morocco']:10.3f}   USA {row['usa']:10.3f}   Morocco = {row['morocco_pct_of_us']:7.3f}% of US")
    print(f"US VC intensity: {r['us_vc_intensity_pct']:.2f}% of GDP")
    for f, d in r["required_cagr"].items():
        print(f"  reach {float(f):.0%} of US VC intensity: " + "  ".join(f"by {t}: CAGR {100*q[1]:.0f}% [{100*q[0]:.0f}-{100*q[2]:.0f}]" for t, q in d.items()))
    print(f"Digital Morocco 2030 funding target ${r['dm2030_funding_target_usd_m']:.0f}M needs CAGR {100*r['cagr_to_dm2030_target']:.0f}%/yr "
          f"(2024->25 actual: {100*r['historical_cagr_2024_2025_um6p']:.1f}%)")
    print("figures:", figs)
