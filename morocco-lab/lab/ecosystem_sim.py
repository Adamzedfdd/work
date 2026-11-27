"""
Stochastic startup-ecosystem simulator for Morocco (vectorized over Monte Carlo scenarios).

STATE (per scenario): number of alive companies whose highest round raised is
  0 pre-seed | 1 seed | 2 pre-Series-A | 3 Series A | 4 Series B | 5 growth (C+) | 6 unicorn (absorbing)
DYNAMICS (one step = one year, 2026..2035):
  * entries:    new pre-seed ~ Poisson(lambda0 * g_entry^t * policy),  direct seed entries ~ Poisson(lambda1 ...)
  * death:      each company at stage s dies with prob d_s
  * advance:    survivors advance to the next round with prob p_s (binomial),
                scaled down by CAPITAL RATIONING when round demand exceeds VC supply
  * capital:    VC supply S_t follows a geometric random walk with uncertain drift/volatility,
                plus policy fund-of-funds capital with private co-investment leverage
PARAMETER UNCERTAINTY: every structural parameter is drawn per scenario from a prior
(Beta for probabilities, lognormal for elasticities). The Series-A -> B hazard is a Bayesian
posterior: Jeffreys prior Beta(0.5, 0.5) updated with ~0 Series B rounds observed over ~24
Series-A company-years (2024-2025), i.e. Beta(0.5, 24.5): the data-driven "Series B gap".
POLICY LEVERS (MAD bn, spent evenly over 2026-2030), concave response a_k * log(1 + x_k / h_k):
  x[0] FUND  - fund-of-funds / co-investment for Series A-C (adds capital, raises A->B)
  x[1] BUILD - venture building & early-stage programs (raises entry rate)
  x[2] TALENT- engineering/AI talent & diaspora return (raises all advance probs, 2-yr lag)
  x[3] MARKET- market access: procurement, sandboxes, Africa/EU expansion (raises B->C->unicorn, cuts death)
mode="fluid" replaces every random draw by its expectation (mean-field ODE-like recursion);
it is used to verify the stochastic simulator and for per-scenario exact optimization (EVPI).
"""
import numpy as np

STAGES = ["pre-seed", "seed", "pre-A", "Series A", "Series B", "growth C+", "unicorn"]
ROUND_SIZE = np.array([0.53, 1.10, 3.28, 7.50, 20.0, 50.0])  # $M; B and C+ sizes are assumptions
LEVERS = ["FUND", "BUILD", "TALENT", "MARKET"]
YEARS = np.arange(2026, 2036)


def draw_params(S, rng):
    """Sample S parameter scenarios from the priors (documented in README)."""
    b = lambda m, k: rng.beta(m * k, (1 - m) * k, S)          # Beta with mean m, concentration k
    lognorm = lambda med, gsd: med * np.exp(np.log(gsd) * rng.standard_normal(S))
    P = {
        "stock0": np.stack([rng.uniform(45, 75, S), rng.uniform(40, 65, S), rng.uniform(10, 20, S),
                            rng.uniform(8, 16, S), rng.uniform(0, 3, S), np.zeros(S)], 1).round(),
        "lam0": rng.uniform(16, 20, S), "lam1": rng.uniform(3, 7, S),            # 2025: 18 pre-seed rounds
        "g_entry": 1 + rng.normal(0.08, 0.04, S),                                 # organic entry growth
        # annual advance probabilities: preseed->seed, seed->preA, preA->A, A->B, B->C, C->unicorn
        "p": np.stack([b(.25, 40), b(.12, 40), b(.25, 30), rng.beta(0.5, 24.5, S), b(.15, 20), b(.04, 20)], 1),
        "p_seed_to_A": b(.04, 40),
        "d": np.stack([b(.18, 50), b(.14, 50), b(.10, 50), b(.08, 50), b(.06, 50), b(.05, 50)], 1),
        "S0": rng.uniform(95, 115, S),                                            # $M VC supply 2025
        "mu": rng.normal(0.10, 0.05, S), "sigma": rng.uniform(0.25, 0.40, S),
        "fx": rng.uniform(8.9, 10.0, S),                                          # MAD per USD
        "leverage": rng.uniform(1.0, 3.0, S),                                     # private $ per public $
        # policy elasticities (median, geometric sd): deliberately wide - this is the key uncertainty
        "a_fund": lognorm(0.8, 1.8), "a_build": lognorm(0.5, 1.6),
        "a_talent": lognorm(0.12, 1.8), "a_market": lognorm(0.35, 1.8),
    }
    return P


def simulate(P, x, rng=None, mode="stochastic", years=YEARS):
    """Run the ecosystem forward. x = MAD bn per lever (total over 2026-2030), shape (4,) or (S,4)."""
    S = P["lam0"].shape[0]
    x = np.broadcast_to(np.asarray(x, float), (S, 4))
    h = np.array([0.3, 0.2, 0.3, 0.2])                                            # half-saturation, MAD bn
    resp = np.log1p(x / h)
    f_fund, f_build = P["a_fund"] * resp[:, 0], P["a_build"] * resp[:, 1]
    f_talent, f_market = P["a_talent"] * resp[:, 2], P["a_market"] * resp[:, 3]
    fund_usd_per_year = x[:, 0] * 1000 / P["fx"] / 5 * (1 + P["leverage"])        # $M/yr, 2026-2030

    stock = P["stock0"].copy(); unicorns = np.zeros(S); supply = P["S0"].copy()
    out = {k: np.zeros((S, len(years))) for k in ("raised", "demand", "scaleups", "unicorns", "alive", "ration", "entries")}
    first_unicorn_year = np.full(S, np.inf)
    for t, yr in enumerate(years):
        active = 1.0 if yr <= 2030 else 0.0                                       # programs run 2026-2030
        lag = min(1.0, max(0.0, (yr - 2026) / 2))                                 # talent effect ramps in
        lam0 = P["lam0"] * P["g_entry"] ** (t + 1) * (1 + f_build * active)
        lam1 = P["lam1"] * P["g_entry"] ** (t + 1) * (1 + 0.5 * f_build * active)
        p = P["p"] * (1 + f_talent[:, None] * lag)
        p[:, 3] *= 1 + f_fund * active
        p[:, 4] *= 1 + f_market; p[:, 5] *= 1 + f_market
        p = np.clip(p, 0, 0.95)
        p_sA = np.clip(P["p_seed_to_A"] * (1 + f_talent * lag), 0, .5)
        d = P["d"] / (1 + 0.5 * f_market[:, None])

        # capital market: supply follows a geometric random walk; policy adds earmarked late-stage money
        z = rng.standard_normal(S) if mode == "stochastic" else np.zeros(S)
        drift = P["mu"] - (0.5 * P["sigma"] ** 2 if mode == "stochastic" else 0)
        supply = supply * np.exp(drift + P["sigma"] * z)
        late_extra = fund_usd_per_year * active

        alive = stock * (1 - d)                                                   # expected / sampled deaths
        if mode == "stochastic":
            alive = rng.binomial(stock.astype(np.int64), 1 - d).astype(float)
        want = alive * p                                                          # desired advancements
        want_sA = alive[:, 1] * p_sA
        early_demand = (want[:, :2] * ROUND_SIZE[1:3]).sum(1)
        late_demand = (want[:, 2:5] * ROUND_SIZE[3:6]).sum(1) + want_sA * ROUND_SIZE[3]
        entry_demand = lam0 * ROUND_SIZE[0] + lam1 * ROUND_SIZE[1]
        avail_late = np.maximum(supply - entry_demand - early_demand, 0) + late_extra
        ration = np.clip(avail_late / np.maximum(late_demand, 1e-9), 0, 1)        # share of late demand funded
        p_eff = p.copy(); p_eff[:, 2:5] *= ration[:, None]; p_sA_eff = p_sA * ration
        # stage 5 -> unicorn is a valuation event, not a round: not capital-rationed
        if mode == "stochastic":
            adv = rng.binomial(alive.astype(np.int64), p_eff).astype(float)
            sA = rng.binomial((alive[:, 1] - adv[:, 1]).astype(np.int64), np.clip(p_sA_eff / np.maximum(1 - p_eff[:, 1], 1e-9), 0, 1)).astype(float)
            new0, new1 = rng.poisson(lam0).astype(float), rng.poisson(lam1).astype(float)
        else:
            adv = alive * p_eff; sA = alive[:, 1] * p_sA_eff; new0, new1 = lam0, lam1
        stay = alive - adv; stay[:, 1] -= sA
        nxt = stay.copy()
        nxt[:, 1:] += adv[:, :-1]; nxt[:, 3] += sA
        new_unicorns = adv[:, 5]
        nxt[:, 0] += new0; nxt[:, 1] += new1
        stock = nxt; unicorns = unicorns + new_unicorns
        first_unicorn_year = np.where((unicorns > 0.5) & np.isinf(first_unicorn_year), yr, first_unicorn_year)

        raised = new0 * ROUND_SIZE[0] + new1 * ROUND_SIZE[1] + (adv[:, :5] * ROUND_SIZE[1:6]).sum(1) + sA * ROUND_SIZE[3]
        out["raised"][:, t] = raised; out["demand"][:, t] = entry_demand + early_demand + late_demand
        out["scaleups"][:, t] = stock[:, 4] + stock[:, 5] + unicorns
        out["unicorns"][:, t] = unicorns; out["alive"][:, t] = stock.sum(1) + unicorns
        out["ration"][:, t] = ration; out["entries"][:, t] = new0 + new1
    out["first_unicorn_year"] = first_unicorn_year
    return out
