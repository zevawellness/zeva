import json, re, html
from pathlib import Path
ROOT=Path(r"C:\Users\PLATINUM Malakpet\Documents\Default Project\zeva-website")
OUT=ROOT/"zeva-audit"/"findings2"/"raw"
data=json.loads((OUT/"parsed_all.json").read_text(encoding="utf-8"))

def norm(s):
    if s is None: return ""
    s=html.unescape(str(s))
    s=s.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2013','-').replace('\u2014','-').replace('\u00a0',' ')
    s=re.sub(r'\s+',' ',s).strip()
    return s

def nodes_of(parsed_list):
    out=[]
    for bi,obj in enumerate(parsed_list):
        if isinstance(obj,dict) and "@graph" in obj:
            for n in obj["@graph"]:
                if isinstance(n,dict): out.append((bi,n))
        elif isinstance(obj,dict): out.append((bi,obj))
        elif isinstance(obj,list):
            for n in obj:
                if isinstance(n,dict): out.append((bi,n))
    return out

def walk(obj,path=""):
    if isinstance(obj,dict):
        for k,v in obj.items(): yield from walk(v,path+"/"+k)
    elif isinstance(obj,list):
        for i,v in enumerate(obj): yield from walk(v,f"{path}[{i}]")
    else:
        yield path,obj

lines=[]
def p(s=""): lines.append(str(s))

p(f"pages={len(data)} blocks={sum(r['block_count'] for r in data.values())}")
for k,r in data.items():
    types=[f"{n.get('@type')}@{n.get('@id')}" for b in r['blocks'] for n in b['nodes']]
    crumbs=[c for c in r['crumbs'] if c['text']!='/']
    p(f"{k}: url={r['url']} blocks={r['block_count']} live_eq_local={r['live_eq_local']} crumbs={crumbs} types={types}")
    if not r['live_eq_local'] and r['firstdiff']:
        p(f"  FIRSTDIFF {r['firstdiff']}")
    for b in r['blocks']:
        if not b['parse_ok']: p(f"  PARSE ERR block{b['index']} {b['error']}")
    # www details visible snippet keys
    p(f"  details_visible={len(r['details'])} {[d['q'] for d in r['details']]}")

p("\n=== HOMEPAGE GRAPH DETAIL ===")
home=data['home']
for bi,obj in enumerate(home['parsed_blocks']):
    p(f"block{bi} context={obj.get('@context') if isinstance(obj,dict) else type(obj)} keys={list(obj.keys()) if isinstance(obj,dict) else ''}")
    for n in ([obj] if isinstance(obj,dict) and '@graph' not in obj else obj.get('@graph',[]) if isinstance(obj,dict) else []):
        p(f"  NODE type={n.get('@type')} id={n.get('@id')} keys={list(n.keys())}")
        if n.get('@type')=='ExerciseGym':
            for kk in ['name','openingHours','openingHoursSpecification','priceRange','paymentAccepted','currenciesAccepted','aggregateRating','hasOfferCatalog','telephone','url','sameAs']:
                if kk in n: p(f"    {kk}={json.dumps(n[kk],ensure_ascii=False)}")
        if n.get('@type')=='FAQPage':
            ents=n.get('mainEntity') or n.get('hasPart') or []
            p(f"    FAQ count={len(ents)}")
            for i,e in enumerate(ents):
                ans=e.get('acceptedAnswer',{})
                p(f"      Q{i+1}: {e.get('name')} || A: {ans.get('text') if isinstance(ans,dict) else ans}")
        if n.get('@type')=='WebSite':
            p(f"    {json.dumps({kk:n[kk] for kk in n if kk not in ('@type','@id')},ensure_ascii=False)}")
        if n.get('@type')=='WebPage':
            p(f"    {json.dumps(n,ensure_ascii=False)[:2000]}")

p("\n=== VISIBLE SNIPPETS (hours/trial) ===")
for k,r in data.items():
    if r['visible_snippets']:
        p(f"-- {k}")
        for pat,ms in r['visible_snippets'].items():
            for m in ms: p(f"   [{pat}] {m}")

p("\n=== ALL SCHEMA STRING LEAF SEARCH ===")
for term in ['Sunday','Free trial','free trial','₹500','500','price','Free Trial']:
    p(f"TERM {term!r}")
    hits=[]
    for k,r in data.items():
        for bi,obj in enumerate(r['parsed_blocks']):
            for path,val in walk(obj):
                if term.lower() in str(val).lower():
                    hits.append(f"{k} b{bi} {path} = {val!r}")
    for h in hits[:80]: p("  "+h)
    p(f"  total {len(hits)}")

p("\n=== OFFER CATALOGS ALL PAGES ===")
for k,r in data.items():
    for bi,obj in enumerate(r['parsed_blocks']):
        for path,val in walk(obj):
            if path.endswith('/hasOfferCatalog') or path.endswith('hasOfferCatalog'):
                p(f"{k} b{bi} {path} = {json.dumps(val,ensure_ascii=False)[:4000]}")

p("\n=== FAQ COMPARISON ===")
def faq_entities(node):
    ents=node.get('mainEntity') or []
    out=[]
    for e in ents:
        ans=e.get('acceptedAnswer',{})
        if isinstance(ans,list): ans=ans[0] if ans else {}
        out.append({"q":norm(e.get('name')),"a":norm(ans.get('text') if isinstance(ans,dict) else ans)})
    return out

for k,r in data.items():
    for bi,obj in enumerate(r['parsed_blocks']):
        for _,n in nodes_of([obj]):
            if n.get('@type')=='FAQPage':
                schema=faq_entities(n)
                vis=[{"q":norm(d['q']),"a":norm(d['a'])} for d in r['details']]
                p(f"-- {k} block{bi} schemaFAQ={len(schema)} visibleDetails={len(vis)}")
                for i,(sq,sa) in enumerate(zip(schema,vis)):
                    qmatch = sq['q']==sa['q']
                    amatch = sq['a']==sa['a']
                    p(f"  Q{i+1} qmatch={qmatch} amatch={amatch}")
                    if not qmatch: p(f"    SQ: {sq['q']}\n    VQ: {sa['q']}")
                    if not amatch:
                        p(f"    SA: {sq['a']}")
                        p(f"    VA: {sa['a']}")
                        # diff first mismatch
                        a,b=sq['a'],sa['a']
                        for j,(ca,cb) in enumerate(zip(a,b)):
                            if ca!=cb:
                                p(f"    firstdiff@{j} schema...{a[max(0,j-60):j+120]!r} visible...{b[max(0,j-60):j+120]!r}"); break
                        else:
                            if len(a)!=len(b): p(f"    len schema={len(a)} visible={len(b)} tail_schema={a[len(b):][:200]!r} tail_visible={b[len(a):][:200]!r}")
                if len(schema)!=len(vis): p(f"  COUNT MISMATCH schema-only={[s['q'] for s in schema[len(vis):]]} visible-only={[v['q'] for v in vis[len(schema):]]}")
                if not vis and schema: p(f"  NO VISIBLE DETAILS - check other markup")

p("\n=== BREADCRUMB COMPARISON ALL ===")
for k,r in data.items():
    vis=[c for c in r['crumbs'] if c['text'] not in ('/','')]
    for bi,obj in enumerate(r['parsed_blocks']):
        for _,n in nodes_of([obj]):
            if n.get('@type')=='BreadcrumbList':
                items=n.get('itemListElement') or []
                sch=[]
                for it in items:
                    sch.append({"position":it.get('position'),"name":it.get('name'),"item":it.get('item')})
                p(f"-- {k} b{bi} schema={sch}")
                p(f"   visible={vis} crumbs_found={r['crumbs_found']}")

p("\n=== NEW PAGES DETAIL ===")
for k in ['free-trial','khatiwala-tank','pcos-programme','post-natal-programme']:
    r=data[k]; p(f"\n### {k} {r['url']}")
    for bi,obj in enumerate(r['parsed_blocks']):
        p(f" block{bi}: {json.dumps(obj,ensure_ascii=False)[:6000]}")

p("\n=== ALL NODES SUMMARY ===")
for k,r in data.items():
    for bi,obj in enumerate(r['parsed_blocks']):
        for _,n in nodes_of([obj]):
            extra=""
            if n.get('@type') in ('WebPage','AboutPage','ContactPage','CollectionPage'):
                extra=f" url={n.get('url')} name={n.get('name')} isPartOf={n.get('isPartOf')} breadcrumb={n.get('breadcrumb')} mainEntity={str(n.get('mainEntity'))[:120]} about={str(n.get('about'))[:120]}"
            elif n.get('@type')=='Article':
                extra=f" headline={n.get('headline')} url={n.get('url')} author={n.get('author')} publisher={n.get('publisher')} about={n.get('about')} datePublished={n.get('datePublished')} dateModified={n.get('dateModified')} inLanguage={n.get('inLanguage')} isPartOf={n.get('isPartOf')}"
            elif n.get('@type')=='BreadcrumbList':
                extra=f" items={[(i.get('position'),i.get('name'),i.get('item')) for i in n.get('itemListElement') or []]}"
            p(f"{k} b{bi} {n.get('@type')} @{n.get('@id')}{extra}")

(OUT/"analysis.txt").write_text("\n".join(lines),encoding="utf-8")
print("wrote analysis.txt lines",len(lines))
