import json,re,html
from pathlib import Path
ROOT=Path(r"C:\Users\PLATINUM Malakpet\Documents\Default Project\zeva-website")
OUT=ROOT/"zeva-audit"/"findings2"/"raw"
data=json.loads((OUT/"parsed_all.json").read_text(encoding="utf-8"))
def strip_no_script(s):
    s=re.sub(r'<script\b[^>]*>.*?</script>',' ',s,flags=re.I|re.S)
    s=re.sub(r'<style\b[^>]*>.*?</style>',' ',s,flags=re.I|re.S)
    # drop head meta attrs? keep body only
    m=re.search(r'<body\b[^>]*>(.*)</body>',s,flags=re.I|re.S)
    if m: s=m.group(1)
    s=re.sub(r'<[^>]+>',' ',s); s=html.unescape(s); return re.sub(r'\s+',' ',s)
patterns=[
 r'Free first session',r'free first',r'really free',r'first session (?:at ZEVA )?is free',r'Book your free[^.]{0,40}',r'Book a free[^.]{0,40}',
 r'Come train, free',r'Talk it through first — free',r'Talk it through first - free',r'>Free<[^>]*<small>',r'\bFree<small>',
 r'Sunday 7:00 am',r'Sunday mornings',r'Sunday between',r'7:00 am – 12',r'Free trial',r'free trial',
]
lines=[]
for name,pat in patterns:
    lines.append(f"PATTERN {pat}")
    total=0
    for k,r in data.items():
        txt=(OUT/f"{k}.html").read_text(encoding="utf-8",errors="replace")
        vis=strip_no_script(txt)
        # line-based raw excluding script blocks for line numbers
        noscript=re.sub(r'<script\b[^>]*>.*?</script>',' ',txt,flags=re.I|re.S)
        for m in re.finditer(pat,vis,flags=re.I):
            total+=1
            lines.append(f"  VIS {k}: ...{vis[max(0,m.start()-90):m.end()+90]}...")
        # also schema leaves already known
    lines.append(f"  visible_total={total}")
lines.append("\n=== LINE REFS (raw live, incl script marked) ===")
for k in data:
    txt=(OUT/f"{k}.html").read_text(encoding="utf-8",errors="replace").splitlines()
    for i,ln in enumerate(txt,1):
        if re.search(r'Free first|really free|free assessment|is free|Come train|Talk it through|Sunday 7|Sunday mornings|class="price">Free|Free first session',ln,flags=re.I):
            tag='SCRIPT' if 'application/ld+json' in txt[max(0,i-30):i+1].__str__() else '?'
            lines.append(f"{k}:{i}: {ln.strip()[:260]}")
lines.append("\n=== PRICING VISIBLE FAQ ANSWERS ===")
for k in ['pricing']:
    r=data[k]
    for d in r['details']: lines.append(f"{k} Q={d['q']} A={d['a']}")
lines.append("\n=== OFFER KEYS CHECK ===")
def walk(o,path=""):
    if isinstance(o,dict):
        for kk,v in o.items():
            yield from walk(v,path+"/"+kk)
            yield (path+"/"+kk, v) if not isinstance(v,(dict,list)) else (path+"/"+kk, type(v).__name__)
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from walk(v,f"{path}[{i}]")
for k,r in data.items():
    keys=set()
    for obj in r['parsed_blocks']:
        for pth,val in walk(obj):
            kk=pth.rsplit('/',1)[-1].split('[')[0]
            if kk in ('price','priceCurrency','availability','priceSpecification'):
                keys.add((pth,val))
    if keys: lines.append(f"{k}: {keys}")
lines.append("(no output above = no price/priceCurrency/availability keys anywhere)")
lines.append("\n=== HOMEPAGE CATALOG ITEMS ===")
home=data['home']['parsed_blocks'][0]
for i,o in enumerate(home['hasOfferCatalog']['itemListElement']):
    lines.append(f"{i} keys={list(o.keys())} itemOffered={o.get('itemOffered')}")
lines.append("\n=== PRICING CATALOG ITEMS ===")
for obj in data['pricing']['parsed_blocks']:
    g=obj.get('@graph',[obj])
    for n in g:
        if n.get('@type')=='WebPage':
            cat=n.get('mainEntity',{})
            for i,o in enumerate(cat.get('itemListElement',[])):
                lines.append(f"{i} keys={list(o.keys())} itemOffered={o.get('itemOffered')}")
lines.append("\n=== ARTICLE FIELDS ===")
for k in ['guide-first-gym','guide-pcos-training','guide-postnatal','guide-women-only-gym']:
    art=data[k]['parsed_blocks'][0]
    lines.append(f"{k}: {json.dumps(art,ensure_ascii=False)}")
lines.append("\n=== NODE @id REF INTEGRITY (homepage) ===")
ids=set()
for obj in data['home']['parsed_blocks']:
    nodes=obj.get('@graph',[obj]) if isinstance(obj,dict) else obj
    for n in nodes:
        if isinstance(n,dict) and n.get('@id'): ids.add(n['@id'])
lines.append(f"ids={ids}")
def refs(o,path=""):
    if isinstance(o,dict):
        if set(o.keys())=={'@id'}: yield path,o['@id']
        for kk,v in o.items(): yield from refs(v,path+"/"+kk)
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from refs(v,f"{path}[{i}]")
for bi,obj in enumerate(data['home']['parsed_blocks']):
    for pth,ref in refs(obj):
        lines.append(f"home b{bi} {pth} -> {ref} resolved_in_homepage={ref in ids}")
lines.append("\n=== ALL @id REFS TO #gym/#website UNRESOLVED ON PAGE (expected cross-page) ===")
for k,r in data.items():
    for bi,obj in enumerate(r['parsed_blocks']):
        for pth,ref in refs(obj):
            if ref.endswith('#gym') or ref.endswith('#website'):
                if k!='home': pass
    # just count
lines.append("\n=== DUPLICATE @id WITHIN PAGE ===")
for k,r in data.items():
    seen={}
    dups=[]
    def collect(o):
        if isinstance(o,dict):
            if '@id' in o and len(o)>1:
                if o['@id'] in seen: dups.append(o['@id'])
                seen[o['@id']]=seen.get(o['@id'],0)+1
            for v in o.values(): collect(v)
        elif isinstance(o,list):
            for v in o: collect(v)
    for obj in r['parsed_blocks']: collect(obj)
    lines.append(f"{k}: ids={list(seen.keys())} dups={dups}")
lines.append("\n=== DEPRECATED TYPES CHECK ===")
bad={'HowTo','SpecialAnnouncement','CourseInfo','EstimatedSalary','LearningVideo'}
found=[]
for k,r in data.items():
    for b in r['blocks']:
        for n in b['nodes']:
            if n.get('@type') in bad: found.append((k,n.get('@type')))
lines.append(f"deprecated_found={found}")
lines.append("\n=== CONTEXT CHECK ===")
for k,r in data.items():
    for b in r['blocks']:
        lines.append(f"{k} b{b['index']} context={b['context']} parse={b['parse_ok']}")
(OUT/"stale.txt").write_text("\n".join(lines),encoding="utf-8")
print("ok",len(lines))
