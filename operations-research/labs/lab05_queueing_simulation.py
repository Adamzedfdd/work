"""
Lab 05 - Queueing theory vs discrete-event simulation (M/M/c), Little's law, staffing.

Theory (M/M/c, arrival rate lam, service rate mu per server, a = lam/mu, rho = a/c < 1):
  Erlang C  P(wait) = [a^c/c! * c/(c-a)] / [sum_{k<c} a^k/k! + a^c/c! * c/(c-a)]
  Wq = P(wait) / (c*mu - lam),   W = Wq + 1/mu,   Lq = lam*Wq   (Little's law L = lam W)

We simulate the same system with an event-driven simulator and compare, with 95% confidence
intervals from independent replications (the right way to report simulation output).

Exercises:
  1. Replace exponential service with lognormal (same mean, CV=2). Theory breaks - by how much?
     Compare with the Allen-Cunneen approximation Wq ~ Wq(M/M/c) * (ca^2 + cs^2)/2.
  2. Find the minimum c giving P(wait) <= 20% (call-centre "square-root staffing": c ~ a + beta*sqrt(a)).
  3. Add a warm-up period and show its effect on bias when the system starts empty.
"""
import heapq
import math
import random
import statistics as st


def erlang_c(lam, mu, c):
    a = lam / mu
    if a >= c:
        return 1.0, math.inf
    top = a ** c / math.factorial(c) * c / (c - a)
    pw = top / (sum(a ** k / math.factorial(k) for k in range(c)) + top)
    return pw, pw / (c * mu - lam)


def simulate_mmc(lam, mu, c, n_customers=50_000, warmup=5_000, seed=0):
    rng = random.Random(seed)
    free_at = [0.0] * c  # time each server becomes free (heap)
    heapq.heapify(free_at)
    t = 0.0; waits = []; waited = 0
    for k in range(n_customers):
        t += rng.expovariate(lam)               # arrival time (FCFS)
        start = max(t, free_at[0])              # earliest free server
        heapq.heapreplace(free_at, start + rng.expovariate(mu))
        if k >= warmup:
            waits.append(start - t); waited += start - t > 1e-12
    return st.mean(waits), waited / len(waits)


if __name__ == "__main__":
    lam, mu, c = 9.0, 1.0, 11   # 9 calls/min, 1 min mean handling, 11 agents (rho = 0.818)
    pw, wq = erlang_c(lam, mu, c)
    print(f"Theory     : P(wait)={pw:.4f}  Wq={wq:.4f}  Lq={lam*wq:.4f}  W={wq+1/mu:.4f}")
    reps = [simulate_mmc(lam, mu, c, seed=s) for s in range(20)]
    wqs = [r[0] for r in reps]; pws = [r[1] for r in reps]
    hw = 2.093 * st.stdev(wqs) / math.sqrt(len(wqs))  # t_{0.975,19}
    print(f"Simulation : P(wait)={st.mean(pws):.4f}  Wq={st.mean(wqs):.4f} +/- {hw:.4f} (95% CI)")
    assert abs(st.mean(wqs) - wq) < 3 * hw + 0.02

    print("\nStaffing table (target: P(wait) <= 20%)")
    for cc in range(10, 16):
        p, w = erlang_c(lam, mu, cc)
        print(f"  c={cc:2d} rho={lam/(cc*mu):.3f}  P(wait)={p:.3f}  Wq={w*60:6.1f} s" + ("  <= target" if p <= .2 else ""))
    print("Lab 05 OK")
