import json, sys, pathlib, traceback
SCRIPTS = r"C:\Users\PLATINUM Malakpet\.config\opencode\skills\seo\scripts"
sys.path.insert(0, SCRIPTS)
import lighthouse_agentic as la  # guarded/local pinned 13.5.0

outdir = pathlib.Path(__file__).parent
url = "https://zevawellness.github.io/zeva/"

sandbox = None
try:
    from browser_proxy import chromium_sandbox_enabled
    sandbox = bool(chromium_sandbox_enabled())
except Exception as e:
    sandbox = f"unknown: {e}"
print("chromium_sandbox_enabled:", sandbox, flush=True)

meta = {"sandbox_enabled": sandbox, "lighthouse_pinned": la.VERIFIED_LIGHTHOUSE, "url": url, "runs": {}}
for strategy in ["mobile", "desktop"]:
    print(f"=== running {strategy} ===", flush=True)
    try:
        lhr = la.run_local(url, strategy, categories=["performance"], timeout=300)
        dest = outdir / f"lighthouse-round2-{strategy}.json"
        dest.write_text(json.dumps(lhr), encoding="utf-8")
        audits = lhr.get("audits", {})
        def num(aid):
            a = audits.get(aid, {})
            return {"score": a.get("score"), "displayValue": a.get("displayValue"), "numericValue": a.get("numericValue")}
        summary = {
            "file": dest.name,
            "lighthouseVersion": lhr.get("lighthouseVersion"),
            "fetchTime": lhr.get("fetchTime"),
            "formFactor": (lhr.get("configSettings") or {}).get("formFactor"),
            "throttling": (lhr.get("configSettings") or {}).get("throttling"),
            "performance_score": (lhr.get("categories", {}).get("performance") or {}).get("score"),
            "metrics": {k: num(k) for k in ["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index","interactive","max-potential-fid","server-response-time"]},
            "runtimeError": lhr.get("runtimeError"),
        }
        meta["runs"][strategy] = summary
        print(json.dumps(summary, indent=2)[:4000], flush=True)
    except Exception as e:
        meta["runs"][strategy] = {"error": str(e), "trace": traceback.format_exc()[-2000:]}
        print("ERROR", strategy, e, flush=True)

(outdir / "lighthouse-round2-summary.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
print("DONE")
