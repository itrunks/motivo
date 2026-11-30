"""Synthetic offline fixture; never a production or OEM data source."""
import csv, json, subprocess, sys, tempfile
from pathlib import Path
root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp)
    registry = p/"registry.csv"
    fields = ["source_id","source_url","terms_or_license_url","factual_use_basis","factual_use_review"]
    source = dict(zip(fields, ["fixture","https://example.invalid/source","https://example.invalid/terms","independently_authored_facts","approved"]))
    def write_registry():
        with registry.open("w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields); w.writeheader(); w.writerow(source)
    ref = [{"sourceId":"fixture","url":source["source_url"],"retrievedAt":"2026-11-30"}]
    common = {"status":"published","sourceRefs":ref,"lastVerifiedAt":"2026-11-30"}
    data = {"schemaVersion":1,"market":"IN","brands":[dict(common,id="fixture-brand",name="Synthetic fixture",market="IN",aliases=[])],"models":[dict(common,id="fixture-model",brandId="fixture-brand",name="Synthetic model",bodyStyle="other")],"variants":[dict(common,id="fixture-variant",modelId="fixture-model",name="Synthetic variant",modelYear=2026,fuel="petrol",transmission="manual")],"specifications":[],"prices":[],"safetyRatings":[]}
    catalogue = p/"catalogue.json"
    catalogue.write_text(json.dumps(data),encoding="utf-8")
    cmd = [sys.executable,str(root/"scripts/validate_catalogue.py"),"--catalogue",str(catalogue),"--registry",str(registry),"--require-published"]
    write_registry()
    subprocess.run(cmd,check=True,cwd=root)
    source["factual_use_review"]="pending"
    write_registry()
    result=subprocess.run(cmd,cwd=root,capture_output=True,text=True)
    if result.returncode != 1 or "not approved" not in result.stdout: raise ValueError("Pending source was not rejected as expected")
    print("PASS: populated synthetic contract and pending-source rejection; zero Firebase writes")
