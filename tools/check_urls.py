#!/usr/bin/env python3
"""Fail if the new build loses, moves or silently changes anything the live site serves.

usage: check_urls.py <new _site dir>

Rules (baseline = tools/baseline/seo.json, captured from the pre-redesign site):
  1. Every baseline URL must still be served.
  2. Non-HTML files (PoCs in /public, images, PDFs, ...) must be byte-identical.
  3. For HTML pages, <title>, meta description and keywords must be unchanged,
     and an existing rel=canonical must not change. Adding a canonical is allowed.
  4. No new path may shadow another repo's GitHub Pages project (reserved-paths.txt).
Intentional exceptions go in tools/baseline/allowed-changes.json as
  {"<url>": {"<field>": "<reason>"}}  -- every exception needs a written reason.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from seo_snapshot import snapshot  # noqa: E402

base = json.load(open(os.path.join(HERE, "baseline", "seo.json")))
allowed_path = os.path.join(HERE, "baseline", "allowed-changes.json")
allowed = json.load(open(allowed_path)) if os.path.exists(allowed_path) else {}
reserved = [l.strip() for l in open(os.path.join(HERE, "baseline", "reserved-paths.txt")) if l.strip()]

new = snapshot(sys.argv[1])
errors = []

for url, old in base.items():
    ok = allowed.get(url, {})
    if url not in new:
        if "removed" not in ok:
            errors.append(f"MISSING   {url}")
        continue
    cur = new[url]
    if "title" not in old:  # non-HTML asset
        if cur["sha256"] != old["sha256"] and "content" not in ok:
            errors.append(f"CHANGED   {url} (file bytes differ)")
        continue
    for field in ("title", "description", "keywords"):
        if cur.get(field) != old.get(field) and field not in ok:
            errors.append(f"SEO       {url} {field}:\n            was: {old.get(field)!r}\n            now: {cur.get(field)!r}")
    if old.get("canonical") and cur.get("canonical") != old["canonical"] and "canonical" not in ok:
        errors.append(f"CANONICAL {url}: {old['canonical']} -> {cur.get('canonical')}")

for url in new:
    for r in reserved:
        if url.lower().startswith(r.lower()):
            errors.append(f"RESERVED  {url} shadows another repo's Pages site at {r}")

added = sorted(set(new) - set(base))
print(f"baseline URLs: {len(base)}  new build URLs: {len(new)}  added: {len(added)}")
if errors:
    print(f"\n{len(errors)} problem(s):")
    print("\n".join("  " + e for e in errors))
    sys.exit(1)
print("OK - every baseline URL is preserved.")
