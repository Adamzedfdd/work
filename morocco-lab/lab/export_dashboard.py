"""Export lab results into one JSON file for the published dashboard: {tables: {...}, meta: [...]}."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from data.snapshot import MAR_REAL_GROWTH, USA_REAL_GROWTH, MAR_DROUGHT_YEARS, MAR_STAGES_2025

ROOT = pathlib.Path(__file__).resolve().parents[1]
R = lambda n: json.loads((ROOT / "results" / f"{n}.json").read_text())
m1, m2, m3 = R("m1_macro"), R("m2_policy"), R("m3_gap")
keys = ["vc_per_capita", "vc_gdp", "rd_gdp", "gdppc_ppp", "deals_per_m"]
tables = {}
tables["gap"] = [{"key": k, "metric": r["metric"], "morocco": round(r["morocco"], 3), "usa": round(r["usa"], 3),
                  "pct_of_us": round(r["morocco_pct_of_us"], 2)} for k, r in zip(keys, m3["rows"])]
tables["cagr"] = [{"target": f"{int(float(f)*100)}% of US VC intensity",
                   **{f"by_{t}": round(100 * q[1]) for t, q in d.items()},
                   **{f"by_{t}_lo": round(100 * q[0]) for t, q in d.items()},
                   **{f"by_{t}_hi": round(100 * q[2]) for t, q in d.items()}} for f, d in m3["required_cagr"].items()]
tables["targets"] = [{"key": "dm2030", "funding_target_usd_m": round(m3["dm2030_funding_target_usd_m"]),
                      "cagr_needed_pct": round(100 * m3["cagr_to_dm2030_target"]),
                      "cagr_2024_2025_pct": round(100 * m3["historical_cagr_2024_2025_um6p"], 1)}]
tables["funnel"] = [{"stage": s, "rounds": v[0], "usd_m": v[1]} for s, v in MAR_STAGES_2025.items()]
tables["growth"] = [{"year": y, "morocco": MAR_REAL_GROWTH[y], "usa": USA_REAL_GROWTH[y],
                     "regime": "drought" if y in MAR_DROUGHT_YEARS else ("global shock" if y in (2020,) else "normal")}
                    for y in MAR_REAL_GROWTH]
# convergence fan from saved figures' data: recompute percentiles quickly from m1 module
from lab import m1_macro_convergence as M1
import numpy as np
rng = np.random.default_rng(2026); F = M1.fit(); conv = []
for name, reform in (("historical", False), ("reform", True)):
    ratio, _, _ = M1.simulate(F, reform, rng)
    q = np.percentile(ratio, [5, 25, 50, 75, 95], axis=0) * 100
    conv += [{"year": int(y), "scenario": name, **{f"p{p}": round(float(q[i, t]), 2) for i, p in enumerate((5, 25, 50, 75, 95))}}
             for t, y in enumerate(M1.YEARS)]
tables["convergence"] = conv
tables["macro"] = [{"scenario": s, "ratio_2025_pct": round(100 * m1[s]["ratio_2025"], 1),
                    "p50_2050_pct": round(100 * m1[s]["ratio_2050_p5_p50_p95"][1], 1),
                    "p5_2050_pct": round(100 * m1[s]["ratio_2050_p5_p50_p95"][0], 1),
                    "p95_2050_pct": round(100 * m1[s]["ratio_2050_p5_p50_p95"][2], 1),
                    "p_25pct_by_2050": round(100 * m1[s]["P_ratio2050_ge_0.25"], 1)} for s in ("historical", "reform")]
PLAN_KEYS = {"No programme": "none", "Stylized current split": "current", "Equal split": "equal", "Optimized (this lab)": "optimized"}
tables["plans"] = [{"key": PLAN_KEYS[k], "plan": k, "fund": s["x"][0], "build": s["x"][1], "talent": s["x"][2], "market": s["x"][3],
                    "e_scaleups": round(s["E_scaleups_2035"], 2), "ci95": round(s["ci95"], 2),
                    "p_ge5_pct": round(100 * s["P_scaleups_ge_5"], 1),
                    "p_unicorn_2030_pct": round(100 * s["P_unicorn_by_2030"], 1),
                    "p_unicorn_2035_pct": round(100 * s["P_unicorn_by_2035"], 1),
                    "alive_2030": round(s["alive_2030_p50"]),
                    "gain_of_optimized": round(s["optimized_minus_this"][0], 2),
                    "gain_ci": round(s["optimized_minus_this"][1], 2)} for k, s in m2["plans"].items()]
tables["marginal"] = [{"lever": k, "per_0_1bn": round(v[0], 3), "ci95": round(v[1], 3)} for k, v in m2["marginal_per_0.1bn"].items()]
tables["frontier"] = [{"budget_mad_bn": f["budget_mad_bn"], "e_scaleups": round(f["E_scaleups"], 2),
                       "fund": f["x"][0], "build": f["x"][1], "talent": f["x"][2], "market": f["x"][3]} for f in m2["frontier"]]
fan = []
for plan in ("No programme", "Optimized (this lab)"):
    q = m2["raised_fan"][plan]
    fan += [{"year": 2026 + t, "plan": PLAN_KEYS[plan], "p5": round(q[0][t], 1), "p50": round(q[2][t], 1), "p95": round(q[4][t], 1)} for t in range(10)]
tables["funding_fan"] = fan
tables["grid"] = json.loads((ROOT / "results" / "m2_grid.json").read_text())
tables["evpi"] = [{"key": "evpi", "evpi_scaleups": round(m2["evpi_scaleups"], 2)}]

code = lambda p: {"label": p, "value": (ROOT / p).read_text(), "type": "code", "lang": "python"}
meta = [{"label": "Lab", "value": "morocco-lab (repository adamzedfdd/work). Rerun: python run_all.py && python lab/export_dashboard.py"},
        {"label": "Inputs", "value": "data/snapshot.py: UM6P 2025 report, Partech 2025, NVCA 2026 Yearbook, World Bank/IMF, WIPO GII, Digital Morocco 2030"},
        code("lab/ecosystem_sim.py"), code("lab/m2_policy_optimization.py"), code("lab/m1_macro_convergence.py"),
        code("lab/m3_gap_vs_usa.py"), code("lab/m2_grid_explorer.py"), code("lab/export_dashboard.py")]
out = ROOT / "dashboard" / "morocco_lab_results.json"
out.write_text(json.dumps({"tables": tables, "meta": meta}, separators=(",", ":")))
print(out, out.stat().st_size, "bytes;", {k: len(v) for k, v in tables.items()})
