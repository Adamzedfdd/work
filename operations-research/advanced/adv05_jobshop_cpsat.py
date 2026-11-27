"""
Advanced 05 - Job-shop scheduling with constraint programming (OR-Tools CP-SAT) vs a big-M MIP.

Instance: Fisher & Thompson ft06 (6 jobs x 6 machines), proven optimal makespan = 55.
CP-SAT model: interval variables + NoOverlap per machine + precedence within jobs; minimize makespan.
MIP model (disjunctive big-M): S_j,k >= S_i,k + p_i,k - M(1 - y) for each pair on a machine.
Lesson: for scheduling with disjunctions, CP-SAT's propagation + clause learning typically
beats a big-M MIP whose LP relaxation is weak (the LP bound ignores the disjunctions).
"""
import time
from ortools.sat.python import cp_model
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds

FT06 = [[(2, 1), (0, 3), (1, 6), (3, 7), (5, 3), (4, 6)],
        [(1, 8), (2, 5), (4, 10), (5, 10), (0, 10), (3, 4)],
        [(2, 5), (3, 4), (5, 8), (0, 9), (1, 1), (4, 7)],
        [(1, 5), (0, 5), (2, 5), (3, 3), (4, 8), (5, 9)],
        [(2, 9), (1, 3), (4, 5), (5, 4), (0, 3), (3, 1)],
        [(1, 3), (3, 3), (5, 9), (0, 10), (4, 4), (2, 1)]]   # (machine, duration)


def solve_cpsat(jobs):
    mdl = cp_model.CpModel(); H = sum(d for j in jobs for _, d in j)
    start, end, by_machine = {}, {}, {}
    for j, ops in enumerate(jobs):
        for k, (mach, dur) in enumerate(ops):
            s = mdl.NewIntVar(0, H, f"s{j}{k}"); e = mdl.NewIntVar(0, H, f"e{j}{k}")
            by_machine.setdefault(mach, []).append(mdl.NewIntervalVar(s, dur, e, f"i{j}{k}"))
            start[j, k], end[j, k] = s, e
            if k:
                mdl.Add(s >= end[j, k - 1])
    for ivs in by_machine.values():
        mdl.AddNoOverlap(ivs)
    mk = mdl.NewIntVar(0, H, "makespan")
    mdl.AddMaxEquality(mk, [end[j, len(o) - 1] for j, o in enumerate(jobs)])
    mdl.Minimize(mk)
    solver = cp_model.CpSolver(); solver.parameters.max_time_in_seconds = 30; solver.parameters.num_workers = 4
    st = solver.Solve(mdl)
    return solver.Value(mk), solver.StatusName(st), {k: solver.Value(v) for k, v in start.items()}


def solve_bigM_mip(jobs, time_limit=60):
    ops = [(j, k, m, d) for j, o in enumerate(jobs) for k, (m, d) in enumerate(o)]
    idx = {(j, k): t for t, (j, k, _, _) in enumerate(ops)}
    pairs = [(a, b) for a in range(len(ops)) for b in range(a + 1, len(ops)) if ops[a][2] == ops[b][2]]
    M = sum(d for *_, d in ops); nS = len(ops); nv = nS + 1 + len(pairs)   # S..., Cmax, y...
    rows, lo, hi = [], [], []
    def row(): return np.zeros(nv)
    for j, o in enumerate(jobs):
        for k in range(1, len(o)):                       # precedence
            r = row(); r[idx[j, k]] = 1; r[idx[j, k - 1]] = -1; rows.append(r); lo.append(o[k - 1][1]); hi.append(np.inf)
        r = row(); r[nS] = 1; r[idx[j, len(o) - 1]] = -1; rows.append(r); lo.append(o[-1][1]); hi.append(np.inf)
    for p, (a, b) in enumerate(pairs):                    # disjunctions
        da, db = ops[a][3], ops[b][3]
        r = row(); r[b] = 1; r[a] = -1; r[nS + 1 + p] = -M; rows.append(r); lo.append(da - M); hi.append(np.inf)
        r = row(); r[a] = 1; r[b] = -1; r[nS + 1 + p] = M; rows.append(r); lo.append(db); hi.append(np.inf)
    c = np.zeros(nv); c[nS] = 1
    integ = np.r_[np.zeros(nS + 1), np.ones(len(pairs))]
    ub = np.r_[np.full(nS + 1, M), np.ones(len(pairs))]
    res = milp(c, constraints=LinearConstraint(np.array(rows), lo, hi), integrality=integ,
               bounds=Bounds(0, ub), options={"time_limit": time_limit})
    return res.fun, res.status


if __name__ == "__main__":
    t = time.time(); mk, status, starts = solve_cpsat(FT06); t_cp = time.time() - t
    print(f"CP-SAT   : makespan={mk} ({status}) in {t_cp:.2f}s")
    t = time.time(); mip, st = solve_bigM_mip(FT06); t_mip = time.time() - t
    print(f"Big-M MIP: makespan={mip:.0f} (status {st}) in {t_mip:.2f}s")
    print("Machine timelines (job:start-end):")
    for mach in range(6):
        seq = sorted((starts[j, k], j, d) for j, o in enumerate(FT06) for k, (m, d) in enumerate(o) if m == mach)
        print(f"  M{mach}: " + "  ".join(f"J{j}:{s}-{s+d}" for s, j, d in seq))
    assert mk == 55 and status == "OPTIMAL"
    print("Advanced 05 OK")
