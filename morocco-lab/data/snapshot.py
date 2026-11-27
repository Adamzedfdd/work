"""
Data snapshot for the Morocco quant lab (compiled Nov 2026).

Every number has a source and, where it is uncertain, a (low, high) range that the
Monte Carlo models sample from. Run `python data/fetch_data.py` on a machine that can reach
api.worldbank.org to refresh the macro series from the World Bank WDI API.

Quality flags:
  "reported" - published by the named source (checked in Nov 2026)
  "approx"   - transcribed from WDI/IMF tables from memory or secondary sources; refresh before publishing
  "assumption" - a modelling prior; the reports always show sensitivity to it
"""

# --- Morocco real GDP growth, % (World Bank WDI NY.GDP.MKTP.KD.ZG) -------------------
# 2018-2025: World Bank / IMF releases (2025 = 4.9%: IMF 2026 Article IV, World Bank Jul 2026).
# 2000-2017: "approx" WDI values - refresh with fetch_data.py.
MAR_REAL_GROWTH = {
    2000: 1.6, 2001: 7.6, 2002: 3.3, 2003: 6.3, 2004: 4.8, 2005: 3.3, 2006: 6.8, 2007: 3.5,
    2008: 5.9, 2009: 4.2, 2010: 3.8, 2011: 5.2, 2012: 3.0, 2013: 4.5, 2014: 2.7, 2015: 4.5,
    2016: 1.1, 2017: 4.2, 2018: 3.1, 2019: 2.9, 2020: -7.2, 2021: 8.2, 2022: 1.8, 2023: 3.7,
    2024: 3.8, 2025: 4.9,
}
# Years with a severe drought hitting agricultural value added (used to label shock regimes).
MAR_DROUGHT_YEARS = {2000, 2005, 2007, 2012, 2016, 2019, 2022}

# US real GDP growth, % (BEA / WDI), "approx".
USA_REAL_GROWTH = {
    2000: 4.1, 2001: 1.0, 2002: 1.7, 2003: 2.8, 2004: 3.9, 2005: 3.5, 2006: 2.8, 2007: 2.0,
    2008: 0.1, 2009: -2.6, 2010: 2.7, 2011: 1.6, 2012: 2.3, 2013: 2.1, 2014: 2.5, 2015: 2.9,
    2016: 1.8, 2017: 2.5, 2018: 3.0, 2019: 2.5, 2020: -2.2, 2021: 6.1, 2022: 2.5, 2023: 2.9,
    2024: 2.8, 2025: 2.0,
}

MACRO = {
    # Level variables, 2025. (value, low, high, source, flag)
    "mar_pop_m":        (36.8, 36.6, 37.2, "HCP 2024 census / IMF table: 36.8M", "reported"),
    "usa_pop_m":        (341.0, 339.0, 343.0, "US Census Bureau 2025 estimate", "approx"),
    "mar_pop_growth":   (0.0085, 0.006, 0.011, "HCP: ~0.85%/yr 2014-2024 intercensal", "approx"),
    "usa_pop_growth":   (0.005, 0.003, 0.007, "US Census Bureau", "approx"),
    "mar_gdp_usd_bn":   (165.0, 155.0, 180.0, "IMF WEO-based estimate for 2025 (per-capita $3,817 in 2023)", "approx"),
    "usa_gdp_usd_bn":   (30300.0, 29800.0, 30800.0, "BEA 2025 nominal GDP", "approx"),
    "mar_gdppc_ppp":    (9800.0, 9200.0, 10400.0, "WDI NY.GDP.PCAP.PP.KD (const. 2021 intl $)", "approx"),
    "usa_gdppc_ppp":    (75000.0, 73000.0, 77000.0, "WDI NY.GDP.PCAP.PP.KD (const. 2021 intl $)", "approx"),
    "mar_rd_gdp":       (0.005, 0.004, 0.008, "WIPO GII 2025 press conference: ~0.5% of GDP", "reported"),
    "usa_rd_gdp":       (0.034, 0.033, 0.036, "OECD MSTI / NSF", "approx"),
    "mar_growth_2026":  (0.045, 0.040, 0.050, "IMF 4.4%, EBRD 4.4%, HCP 5.0%, BAM ~4.5%", "reported"),
    "mad_per_usd":      (9.3, 8.9, 10.0, "Bank Al-Maghrib reference rate range 2025-26", "approx"),
    "gii_rank_2025":    (57, 57, 57, "WIPO Global Innovation Index 2025", "reported"),
    "gii_rank_2026":    (54, 54, 54, "WIPO Global Innovation Index 2026", "reported"),
}

# --- Venture capital ------------------------------------------------------------------
VC = {
    "mar_2025_usd_m":   (108.44, 80.0, 108.44, "UM6P Morocco Startup Ecosystem Report 2025 (48 rounds); "
                                               "Partech counts $80M / 29 deals with a narrower scope", "reported"),
    "mar_2024_usd_m":   (94.96, 70.0, 94.96, "UM6P report 2024 (40 deals); Africa: The Big Deal $70M", "reported"),
    "mar_2025_rounds":  (48, 29, 48, "UM6P 2025 / Partech 2025", "reported"),
    "usa_2025_usd_bn":  (320.0, 320.0, 320.0, "NVCA 2026 Yearbook / PitchBook: 15,352 deals", "reported"),
    "usa_2025_deals":   (15352, 15352, 15352, "NVCA 2026 Yearbook", "reported"),
    "usa_top_concentration": (0.50, 0.50, 0.50, "PitchBook Q4 2025: 50% of value in 0.05% of deals", "reported"),
    "africa_2025_usd_bn": (4.1, 4.1, 4.1, "Partech Africa Tech VC Report 2025 (equity + debt)", "reported"),
}

# 2025 Moroccan rounds by stage (UM6P 2025 report via Hespress / Morocco World News).
MAR_STAGES_2025 = {
    #  stage          rounds  total $M  median round $M
    "pre-seed":       (18,    10.33,    0.53),
    "seed":           (17,    25.88,    1.10),
    "pre-series-a":   (7,     20.82,    3.28),
    "series-a":       (6,     51.41,    7.50),
    "series-b":       (0,     0.0,      None),   # no public Series B in 2025 (the "Series B gap")
}

# --- Policy: Digital Morocco 2030 -------------------------------------------------------
POLICY = {
    "startup_envelope_mad_bn": (1.3, 1.3, 1.3, "Ministry of Digital Transition, Dec 2025: MAD 1.3bn "
                                               "(~MAD 750M for venture building)", "reported"),
    "venture_building_mad_bn": (0.75, 0.75, 0.75, "same", "reported"),
    "financing_mobilized_mad_bn": (2.5, 2.5, 2.5, "Morocco World News, Sep 2026", "reported"),
    "target_startups_2030":    (3000, 3000, 3000, "Digital Morocco 2030 (1,000 by 2026)", "reported"),
    "target_funding_2030_mad_bn": (7.0, 7.0, 7.0, "Digital Morocco 2030 (MAD 7bn raised; target year "
                                                  "reported as 2026 by some sources, 2030 by others)", "reported"),
    "target_unicorns_2030":    (2, 1, 2, "Digital Morocco 2030: 1-2 unicorns by 2030", "reported"),
}

SOURCES = [
    ("UM6P Morocco Startup Ecosystem Report 2025 (Morocco World News)",
     "https://www.moroccoworldnews.com/2026/08/333604/um6p-report-moroccos-startup-funding-spread-across-more-companies-in-2025/"),
    ("Hespress: stage breakdown 2025", "https://fr.hespress.com/484438-startups-lecosysteme-national-franchit-un-cap-mais-bute-encore-sur-la-serie-b.html"),
    ("Médias24: Partech count, $80M in 2025", "https://medias24.com/2026/01/28/startups-technologiques-au-maroc-80-m-leves-en-2025-hausse-du-nombre-de-deals-1618587/"),
    ("Partech Africa Tech VC Report 2025", "https://partech-admin.prod.unomena.io/media/documents/2025_Partech-Africa-Tech-VC-Report.pdf"),
    ("Morocco World News: MAD 1.3bn startup envelope", "https://www.moroccoworldnews.com/2025/12/271730/morocco-commits-mad-1-3-billion-to-boost-startups-under-digital-2030-strategy/"),
    ("Atalayar: 1-2 unicorns by 2030 target", "https://www.atalayar.com/en/articulo/economy-and-business/morocco-plans-to-have-two-startups-in-the-unicorn-club-by-2030/20241128080000207967.html"),
    ("NVCA 2026 Yearbook", "https://nvca.org/?p=124853"),
    ("PitchBook-NVCA Venture Monitor Q4 2025", "https://nvca.org/wp-content/uploads/2026/01/q4-2025-pitchbook-nvca-venture-monitor.pdf"),
    ("World Bank: Morocco strongest growth in a decade (Jul 2026)", "https://www.worldbank.org/en/news/press-release/2026/07/23/public-investment-powers-morocco-s-strongest-growth-in-a-decade"),
    ("IMF 2026 Article IV, Morocco", "https://www.imf.org/-/media/files/publications/cr/2026/english/1marea2026001-source-pdf.pdf"),
    ("WIPO GII 2025 Morocco profile", "https://www.wipo.int/edocs/gii-ranking/2025/ma.pdf"),
    ("WIPO GII 2026 Morocco profile", "https://www.wipo.int/edocs/gii-ranking/2026/ma.pdf"),
]
