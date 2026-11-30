"""Bounded research-only Wikidata identity lookup; no Firebase."""
import argparse, datetime, hashlib, json, time, unicodedata
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from urllib.error import HTTPError
ROOT=Path(__file__).resolve().parents[1]
API="https://www.wikidata.org/w/api.php"
def norm(s): return " ".join(unicodedata.normalize("NFKC",s).casefold().split())
def texts(e):
    return [e.get("labels",{}).get("en",{}).get("value","")]+[a["value"] for a in e.get("aliases",{}).get("en",[])]
def claims(e,p):
    return {s.get("mainsnak",{}).get("datavalue",{}).get("value",{}).get("id") for s in e.get("claims",{}).get(p,[]) if s.get("rank")!="deprecated"}-{None}
def match(brand,model,entities):
    allowed={norm(model),norm(brand+" "+model)}
    return [e["id"] for e in entities.values() if any(norm(x) in allowed for x in texts(e)) and any(norm(x)==norm(brand) for mid in claims(e,"P176") for x in texts(entities.get(mid,{})))]
def main():
    p=argparse.ArgumentParser();p.add_argument("--offset",type=int,default=0);p.add_argument("--limit",type=int,default=25);p.add_argument("--cache",type=Path,default=Path(".cache/wikidata"));p.add_argument("--output",type=Path,required=True);a=p.parse_args()
    if not 0<=a.offset<251 or not 1<=a.limit<=25: p.error("bounded batch: 1–25")
    a.cache.mkdir(parents=True,exist_ok=True)
    def request(**params):
        url=API+"?"+urlencode(dict(params,format="json",maxlag=5))
        f=a.cache/(hashlib.sha256(url.encode()).hexdigest()+".json")
        if f.exists() and time.time()-f.stat().st_mtime<604800: return json.loads(f.read_text())
        time.sleep(1)
        with urlopen(Request(url,headers={"User-Agent":"MotivoResearch/1.0 (https://github.com/itrunks/motivo)"}),timeout=15) as response: data=json.load(response)
        if "error" in data: raise RuntimeError(str(data["error"]))
        entry={"url":url,"retrieved_at":datetime.datetime.now(datetime.timezone.utc).isoformat(),"data":data}
        f.write_text(json.dumps(entry));return entry
    inventory=json.loads((ROOT/"research/india/consolidated-inventory-2026-11-28.json").read_text())["models"]
    out=[]; blocked=False
    for m in inventory[a.offset:a.offset+a.limit]:
        b,n=m["brand"],m["model"]; row={"brand":b,"model":n,"india_availability":"not_available","publication_status":"quarantined","provenance":[]}
        try:
            if blocked: raise RuntimeError("batch stopped after upstream error")
            s=request(action="wbsearchentities",search=b+" "+n,language="en",type="item",limit=10)
            row["provenance"].append({k:v for k,v in s.items() if k!="data"})
            ids=[x["id"] for x in s["data"]["search"]]
            entities={}
            def fetch(ids):
                for i in range(0,len(ids),50):
                    r=request(action="wbgetentities",ids="|".join(ids[i:i+50]),props="labels|aliases|claims|info",languages="en")
                    row["provenance"].append({k:v for k,v in r.items() if k!="data"});entities.update(r["data"]["entities"])
            fetch(ids);fetch(sorted(set().union(*(claims(e,"P176") for e in entities.values()))))
            matches=[x for x in match(b,n,entities) if x in ids]
            row.update(status="matched" if len(matches)==1 else "ambiguous" if matches else "unmatched",candidate_ids=ids,matched_ids=matches,evidence=[{"id":x,"revision":entities[x].get("lastrevid"),"manufacturer_ids":sorted(claims(entities[x],"P176")),"url":"https://www.wikidata.org/wiki/"+x} for x in matches])
        except (OSError,ValueError,KeyError,RuntimeError) as e:
            row.update(status="retrieval_error",reason=str(e));blocked=True
        out.append(row)
    a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps({"license":"CC0","offset":a.offset,"records":out},indent=2)+"\n")
if __name__=="__main__": main()
