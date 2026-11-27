"""Run the full Morocco quant lab: macro convergence, startup-policy optimization, US gap analysis."""
import subprocess, sys, pathlib, time
root = pathlib.Path(__file__).parent
for m in ("m1_macro_convergence", "m2_policy_optimization", "m2_grid_explorer", "m3_gap_vs_usa", "export_dashboard"):
    t = time.time(); print(f"\n===== {m} =====", flush=True)
    subprocess.run([sys.executable, str(root / "lab" / f"{m}.py")], check=True)
    print(f"({time.time()-t:.0f}s)")
