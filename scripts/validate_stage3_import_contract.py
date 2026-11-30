"""Offline import plan only. No Firebase SDK, credentials or network."""
import csv, json, subprocess, sys
from pathlib import Path
root = Path(__file__).resolve().parents[1]
def load(p): return json.loads((root/p).read_text(encoding="utf-8"))
def require(ok, msg):
    if not ok: raise ValueError(msg)
d = load("research/india/stage3-dry-run-catalogue.json")
with (root/"data/source-registry.csv").open(encoding="utf-8-sig", newline="") as f:
    sources = list(csv.DictReader(f))
approved = {r["source_id"] for r in sources if r.get("factual_use_review") == "approved" and r.get("factual_use_basis") == "independently_authored_facts" and r.get("terms_or_license_url","").startswith("https://")}
require(d["production_import_approved"] is False and d["mode"] == "dry_run_only", "Unsafe mode")
require(all(r["publication_status"] == "quarantined" for r in d["records"]), "Promotion requires explicit contract review")
collections = ("brands","models","variants","specifications","prices","safetyRatings")
plan = {"schemaVersion":1,"market":"IN",**{k:[] for k in collections}}
expected = load("research/india/stage3-import-plan.json")
require(plan == expected, "Import plan mismatch")
subprocess.run([sys.executable, str(root/"scripts/validate_catalogue.py"), "--catalogue", "research/india/stage3-import-plan.json"], cwd=root, check=True)
print(f"PASS: {len(d['records'])} quarantined; {len(approved)} approved factual sources; 0 planned documents; 0 writes")
