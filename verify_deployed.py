#!/usr/bin/env python3
"""
Check a deployed copy of this portfolio from YOUR machine (standard library only).

Usage:   python3 verify_deployed.py https://portfolio-rohit-joshi1.vercel.app
Checks:  every page loads, CSS/JS assets load, the deployed build is the new one,
         and every external link in js/content.js responds.
LinkedIn blocks automated requests, so it is reported as "open manually".
"""
import re, sys, urllib.request, urllib.error

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://portfolio-rohit-joshi1.vercel.app").rstrip("/")
UA = {"User-Agent": "Mozilla/5.0 (portfolio-verifier)"}
PAGES = ["/", "/about/", "/projects/", "/contributions/", "/learning/", "/connect/", "/transitions/"]
ASSETS = ["/styles/main.css", "/js/content.js", "/js/transitions.js", "/js/render.js", "/js/challenge.js", "/js/idcard.js", "/js/dotgrid.js", "/js/herorun.js", "/js/skillgraph.js", "/assets/rohit-portrait.jpg", "/favicon.svg"]
problems = []

def get(url, method="GET"):
    req = urllib.request.Request(url, headers=UA, method=method)
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return r.status, r.read().decode("utf-8", "replace") if method == "GET" else ""
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception as e:
        return 0, str(e)

def report(ok, label, extra=""):
    print(("PASS  " if ok else "FAIL  ") + label + (f"  {extra}" if extra else ""))
    if not ok: problems.append(label)

print(f"Checking {BASE}\n")
print("-- pages")
for p in PAGES:
    code, _ = get(BASE + p); report(code == 200, p, f"HTTP {code}")
print("\n-- assets")
for a in ASSETS:
    code, _ = get(BASE + a); report(code == 200, a, f"HTTP {code}")

print("\n-- deployed build is the new version")
code, content = get(BASE + "/js/content.js")
report(code == 200 and "Trace the output" in content, "content.js contains the new homepage challenge")
report('label: "Contributions"' in content, "navigation has Contributions")
code_j, _ = get(BASE + "/journey/")
report(code_j == 404, "old /journey/ page is gone", f"HTTP {code_j}")
report('expectedGraduation: ""' not in content, "expectedGraduation is filled in (you must confirm it)")

print("\n-- external links from content.js")
urls = sorted(set(re.findall(r'https?://[^"\s\\)]+', content)))
for u in urls:
    if "linkedin.com" in u:
        print(f"MANUAL {u}  (LinkedIn blocks scripts: open it in a browser)"); continue
    code, _ = get(u)
    report(code in (200, 301, 302), u, f"HTTP {code}")
print("\n-- README files actually exist on GitHub (the #readme links return 200 even without one)")
for repo in ("Portfolio", "projects"):
    code, _ = get(f"https://raw.githubusercontent.com/rohitjoshi28/{repo}/HEAD/README.md")
    report(code == 200, f"README.md exists in rohitjoshi28/{repo}", f"HTTP {code}")

if "mailto:" in content:
    print("INFO  email link is a mailto: link; click it on the Contact page to confirm your mail app opens")

print("\nRESULT:", "all automated checks passed" if not problems else f"{len(problems)} problem(s): " + "; ".join(problems))
