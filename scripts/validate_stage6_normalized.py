import json, subprocess, sys, hashlib
from pathlib import Path
from validate_safety_applicability import applicable
root=Path(__file__).resolve().parents[1]
path=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/"research/india/stage3-import-plan.json"
registry=root/"data/source-registry.csv"
subprocess.run([sys.executable,str(root/"scripts/validate_catalogue.py"),"--catalogue",str(path),"--registry",str(registry)],check=True)
d=json.loads(path.read_text())
keys=("brands","models","variants","specifications","prices","safetyRatings")
if set(d)!={"schemaVersion","market",*keys}: raise ValueError("Unexpected or missing root fields")
for k in keys:
 if not isinstance(d[k],list): raise ValueError("Invalid collection "+k)
for k in keys[:3]:
 for r in d[k]:
  if r.get("status")!="published": raise ValueError("Nonpublished record "+k)
  if not isinstance(r.get("name"),str) or not r["name"].strip(): raise ValueError("Missing name")
brands={r["id"] for r in d["brands"]}
models={r["id"]:r for r in d["models"]}
variants={r["id"]:r for r in d["variants"]}
for r in models.values():
 if r["brandId"] not in brands: raise ValueError("Missing published brand")
for r in variants.values():
 if r["modelId"] not in models: raise ValueError("Missing published model")
for r in d["safetyRatings"]:
 if r.get("variantId") is not None and (r["variantId"] not in variants or variants[r["variantId"]]["modelId"]!=r["modelId"]): raise ValueError("Safety variant/model mismatch")
 # Fail closed until explicit variant-level evidence and approval exist.
 v=variants.get(r.get("variantId"))
 if not v or not applicable(r,dict(v,market=d["market"])): raise ValueError("Safety applicability or approval missing")
print(json.dumps({"mode":"offline","counts":{k:len(d[k]) for k in keys},"checksum":hashlib.sha256(json.dumps(d,sort_keys=True,separators=(",",":"),allow_nan=False).encode()).hexdigest(),"activationAllowed":False,"productionWrites":0}))
