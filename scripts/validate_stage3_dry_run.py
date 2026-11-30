import json, unicodedata
from pathlib import Path
root = Path(__file__).resolve().parents[1]
def load(p): return json.loads((root / p).read_text(encoding="utf-8"))
def norm(s): return " ".join(unicodedata.normalize("NFKC", s).strip().lower().split())
d = load("research/india/stage3-dry-run-catalogue.json")
source = load(d["source_inventory"])
def require(ok, message):
    if not ok: raise ValueError(message)
require(d["schema_version"] == 1 and d["mode"] == "dry_run_only" and d["production_import_approved"] is False, "Unsafe import mode")
expected = {norm(m["brand_id"])+":"+norm(m["model"]): m for m in source["models"]}
require(len(expected) == len(source["models"]) == 251, "Duplicate or missing inventory identities")
rows = d["records"]
require(len(rows) == len({r["id"] for r in rows}) == len(expected), "Duplicate or missing normalized rows")
require({r["id"] for r in rows} == set(expected), "Inventory mismatch")
fields = ["variants","price","fuel","transmission","engine","safety","features","NVH","suspension","real_world_efficiency","ownership_cost","OEM_accessories","warranty"]
for r in rows:
    m = expected[r["id"]]
    require(r["brand"] == m["brand"] and r["model"] == m["model"] and r["market"] == "IN", "Identity mismatch")
    require(r["publication_status"] == "quarantined" and r["identity_status"] == "unverified" and r["source_rights"] == "pending", "Unexpected publication eligibility")
    require(set(r["fields"]) == set(fields), "Field schema mismatch")
    require(all(v == {"status":"not_available","value":None} for v in r["fields"].values()), "Unsupported value escaped quarantine")
    require(bool(r["quarantine_reason"]), "Missing quarantine reason")
print(f"PASS: {len(rows)} unique normalized rows; 0 publishable; no production writes")
