import json, collections, sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
inventory=json.loads((root/"research/india/consolidated-inventory-2026-11-28.json").read_text())["models"]
rows=[]
for offset in range(0,251,25):
    d=json.loads((Path(sys.argv[1])/f"batch-{offset}.json").read_text())
    if d["offset"]!=offset or d["license"]!="CC0": raise ValueError("batch metadata")
    rows.extend(d["records"])
if [(r["brand"],r["model"]) for r in rows]!=[(r["brand"],r["model"]) for r in inventory]: raise ValueError("inventory coverage mismatch")
for r in rows:
    if r["publication_status"]!="quarantined" or r["india_availability"]!="not_available": raise ValueError("unsafe publication")
    s=r["status"]
    if s not in {"matched","ambiguous","unmatched","retrieval_error"}: raise ValueError("invalid status")
    if s!="retrieval_error":
        n=len(r["matched_ids"])
        if not r["provenance"] or (s=="matched" and n!=1) or (s=="ambiguous" and n<2) or (s=="unmatched" and n!=0): raise ValueError("invalid evidence")
        if any(not e["revision"] or not e["manufacturer_ids"] for e in r["evidence"]): raise ValueError("missing revision/manufacturer")
counts=dict(collections.Counter(r["status"] for r in rows))
summary={"records":rows,"counts":counts,"production_writes":0}
(Path(sys.argv[1])/"validated-results.json").write_text(json.dumps(summary,indent=2)+"\n")
print(json.dumps(counts))
