"""Refresh macro series from the World Bank WDI API (needs network access to api.worldbank.org).

Usage:  python data/fetch_data.py        -> writes data/wdi_refresh.json and prints a diff vs snapshot.py
"""
import json, pathlib, urllib.request, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from snapshot import MAR_REAL_GROWTH, USA_REAL_GROWTH

INDICATORS = ["NY.GDP.MKTP.KD.ZG", "NY.GDP.MKTP.CD", "SP.POP.TOTL", "NY.GDP.PCAP.PP.KD", "GB.XPD.RSDV.GD.ZS"]
URL = "https://api.worldbank.org/v2/country/MAR;USA/indicator/{}?format=json&per_page=500&date=1990:2026"

out = {}
for ind in INDICATORS:
    with urllib.request.urlopen(URL.format(ind), timeout=30) as r:
        rows = json.load(r)[1]
    out[ind] = {f"{x['countryiso3code']}:{x['date']}": x["value"] for x in rows if x["value"] is not None}
path = pathlib.Path(__file__).with_name("wdi_refresh.json")
path.write_text(json.dumps(out, indent=1))
print(f"wrote {path}")
for iso, snap in (("MAR", MAR_REAL_GROWTH), ("USA", USA_REAL_GROWTH)):
    for y, v in snap.items():
        live = out["NY.GDP.MKTP.KD.ZG"].get(f"{iso}:{y}")
        if live is not None and abs(live - v) > 0.3:
            print(f"  {iso} {y}: snapshot {v:+.1f}%  WDI {live:+.2f}%  <- update snapshot")
