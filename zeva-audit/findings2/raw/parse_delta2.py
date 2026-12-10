import json, re, html, os, sys, glob
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(r"C:\Users\PLATINUM Malakpet\Documents\Default Project\zeva-website")
OUT = ROOT / "zeva-audit" / "findings2" / "raw"
SITE = "https://zevawellness.github.io/zeva/"
PAGES = {
 "home": ("", "index.html"),
 "services": ("services.html","services.html"),
 "pricing": ("pricing.html","pricing.html"),
 "contact": ("contact.html","contact.html"),
 "guides": ("guides.html","guides.html"),
 "guide-first-gym": ("guide-first-gym.html","guide-first-gym.html"),
 "guide-pcos-training": ("guide-pcos-training.html","guide-pcos-training.html"),
 "guide-postnatal": ("guide-postnatal.html","guide-postnatal.html"),
 "guide-women-only-gym": ("guide-women-only-gym.html","guide-women-only-gym.html"),
 "about": ("about.html","about.html"),
 "privacy": ("privacy.html","privacy.html"),
 "terms": ("terms.html","terms.html"),
 "free-trial": ("free-trial.html","free-trial.html"),
 "khatiwala-tank": ("khatiwala-tank.html","khatiwala-tank.html"),
 "pcos-programme": ("pcos-programme.html","pcos-programme.html"),
 "post-natal-programme": ("post-natal-programme.html","post-natal-programme.html"),
}

def strip_tags(s, keep_dashes=False):
    # remove script/style first handled by caller for visible text
    s = re.sub(r'<script\b[^>]*>.*?</script>', ' ', s, flags=re.I|re.S)
    s = re.sub(r'<style\b[^>]*>.*?</style>', ' ', s, flags=re.I|re.S)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = html.unescape(s)
    s = s.replace('\u00a0',' ')
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def norm(s):
    if s is None: return ""
    s = html.unescape(str(s))
    s = s.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2013','-').replace('\u2014','-')
    s = re.sub(r'\s+',' ',s).strip()
    return s

def blocks_from_html(text):
    res=[]
    for m in re.finditer(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', text, flags=re.I|re.S):
        raw=m.group(1).strip()
        res.append(raw)
    return res

def flatten_nodes(obj):
    nodes=[]
    if isinstance(obj, dict):
        if "@graph" in obj and isinstance(obj["@graph"], list):
            for n in obj["@graph"]: nodes.append(n)
        else:
            nodes.append(obj)
        # also nested? keep top
    elif isinstance(obj, list):
        nodes.extend(obj)
    return nodes

def types_of(node):
    if not isinstance(node, dict): return []
    t=node.get("@type")
    if isinstance(t,list): return t
    return [t] if t else []

class CrumbParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_nav=False; self.nav_attrs=""; self.depth=0; self.items=[]; self.cur=None; self.text=""
        self.found=False
    def handle_starttag(self,tag,attrs):
        ad=dict(attrs)
        cls=ad.get("class","") or ""
        aria=ad.get("aria-label","") or ""
        if tag=="nav" and ("crumb" in cls.lower() or "breadcrumb" in aria.lower() or "breadcrumb" in cls.lower()):
            self.in_nav=True; self.found=True; self.depth=1; self.nav_attrs=str(ad); return
        if self.in_nav:
            if tag=="nav": self.depth+=1
            if tag=="a":
                self.cur={"href":ad.get("href"),"text":""}
            elif tag=="span" and self.cur is None:
                self.cur={"href":None,"text":"", "span_attrs":ad}
    def handle_endtag(self,tag):
        if self.in_nav:
            if tag=="a" and self.cur is not None:
                self.cur["text"]=norm(self.cur["text"]); self.items.append(self.cur); self.cur=None
            elif tag=="span" and self.cur is not None and self.cur.get("href") is None:
                self.cur["text"]=norm(self.cur["text"]); self.items.append(self.cur); self.cur=None
            if tag=="nav":
                self.depth-=1
                if self.depth<=0: self.in_nav=False
    def handle_data(self,data):
        if self.in_nav and self.cur is not None:
            self.cur["text"]+=data

def extract_details(text):
    # return list {q,a_raw_html_text}
    out=[]
    for m in re.finditer(r'<details\b[^>]*>(.*?)</details>', text, flags=re.I|re.S):
        inner=m.group(1)
        qm=re.search(r'<summary\b[^>]*>(.*?)</summary>', inner, flags=re.I|re.S)
        q=strip_tags(qm.group(1)) if qm else ""
        body=re.sub(r'<summary\b[^>]*>.*?</summary>',' ',inner,flags=re.I|re.S)
        a=strip_tags(body)
        out.append({"q":q,"a":a})
    return out

def extract_faq_headings(text):
    # fallback h3 + p pairs (visible faq maybe not details)
    return []

results={}
for key,(urlpath,local) in PAGES.items():
    live_html=(OUT/f"{key}.html").read_text(encoding="utf-8",errors="replace")
    local_path=ROOT/local
    local_html=local_path.read_text(encoding="utf-8",errors="replace") if local_path.exists() else ""
    # live match local? byte compare normalized CRLF
    live_norm=live_html.replace("\r\n","\n")
    local_norm=local_html.replace("\r\n","\n")
    same = (live_norm==local_norm)
    firstdiff=None
    if not same:
        # find first diff idx
        for i,(a,b) in enumerate(zip(live_norm,local_norm)):
            if a!=b:
                firstdiff={"idx":i,"live":live_norm[max(0,i-80):i+120],"local":local_norm[max(0,i-80):i+120]}; break
        else:
            firstdiff={"len_live":len(live_norm),"len_local":len(local_norm)}
    raws=blocks_from_html(live_html)
    blocks=[]
    for idx,raw in enumerate(raws):
        b={"index":idx,"chars":len(raw),"parse_ok":False,"error":None,"context":None,"nodes":[],"raw_head":raw[:200]}
        try:
            obj=json.loads(raw)
            b["parse_ok"]=True
            if isinstance(obj,dict): b["context"]=obj.get("@context")
            nodes=flatten_nodes(obj)
            b["nodes"]=[]
            for n in nodes:
                if isinstance(n,dict):
                    b["nodes"].append({"@type":n.get("@type"),"@id":n.get("@id"),"url":n.get("url"),"name":n.get("name")})
                else:
                    b["nodes"].append({"non_dict":str(type(n))})
            b["parsed"]=obj
        except Exception as e:
            b["error"]=f"{type(e).__name__}: {e}"
        blocks.append(b)
    # crumbs
    cp=CrumbParser(); cp.feed(live_html)
    visible=strip_tags(live_html)
    # visible hours context snippets
    snippets={}
    for pat in [r'Sunday[^.]{0,120}', r'Mon[^.]{0,120}', r'Monday[^.]{0,120}', r'06:00[^.]{0,80}', r'6 am[^.]{0,80}', r'₹500[^.]{0,160}', r'500[^.]{0,120}']:
        ms=re.findall(pat, visible, flags=re.I)
        if ms: snippets[pat]=ms[:6]
    # details
    details=extract_details(live_html)
    results[key]={
        "url": SITE+urlpath,
        "local_file": local,
        "live_eq_local": same,
        "firstdiff": firstdiff,
        "live_len": len(live_html), "local_len": len(local_html),
        "block_count": len(raws),
        "blocks": [{k:v for k,v in b.items() if k!="parsed"} for b in blocks],
        "parsed_blocks": [b.get("parsed") for b in blocks],
        "crumbs_found": cp.found, "crumbs_attrs": cp.nav_attrs, "crumbs": cp.items,
        "details": details,
        "visible_snippets": snippets,
        "visible_text_len": len(visible),
    }

# save without parsed duplication? keep parsed for analysis scripts following
Path(OUT/"parsed_all.json").write_text(json.dumps(results,ensure_ascii=False,indent=1),encoding="utf-8")
print(f"pages={len(results)} total_blocks={sum(r['block_count'] for r in results.values())} parse_ok={sum(1 for r in results.values() for b in r['blocks'] if b['parse_ok'])}")
for k,r in results.items():
    types=[]
    for b in r["blocks"]:
        for n in b["nodes"]: types.append(f"{n.get('@type')}@{n.get('@id')}")
    print(f"{k:24} blocks={r['block_count']} live_eq_local={r['live_eq_local']} crumbs={r['crumbs']} types={types}")
    for b in r["blocks"]:
        if not b["parse_ok"]: print("  PARSE ERR",b["index"],b["error"])
