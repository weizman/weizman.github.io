#!/usr/bin/env python3
"""Snapshot every URL a built Jekyll site serves, plus the SEO-relevant bits of each page.

usage: seo_snapshot.py <_site dir> <out.json>
"""
import hashlib, html, json, os, re, sys
from html.parser import HTMLParser


class Head(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta, self.canonical, self.title, self._in_title, self._title_done = {}, None, "", False, False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title" and not self._title_done:
            self._in_title = True
        elif tag == "meta":
            key = a.get("property") or a.get("name")
            if key and "content" in a and key not in self.meta:
                self.meta[key] = a["content"]
        elif tag == "link" and (a.get("rel") or "").lower() == "canonical" and self.canonical is None:
            self.canonical = a.get("href")

    def handle_endtag(self, tag):
        if tag == "title" and self._in_title:
            self._in_title, self._title_done = False, True

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def norm(s):
    return re.sub(r"\s+", " ", html.unescape(s or "")).strip()


def url_for(rel):
    rel = "/" + rel.replace(os.sep, "/")
    return rel[: -len("index.html")] if rel.endswith("/index.html") else rel


def snapshot(site):
    out = {}
    for root, _, files in os.walk(site):
        for f in files:
            path = os.path.join(root, f)
            rel = os.path.relpath(path, site)
            data = open(path, "rb").read()
            entry = {"sha256": hashlib.sha256(data).hexdigest()}
            if f.endswith(".html"):
                p = Head()
                p.feed(data.decode("utf-8", "replace"))
                entry.update(
                    title=norm(p.title),
                    description=norm(p.meta.get("description")),
                    keywords=norm(p.meta.get("keywords")),
                    canonical=p.canonical,
                    og_title=norm(p.meta.get("og:title")),
                    og_image=p.meta.get("og:image"),
                    robots=p.meta.get("robots"),
                )
            out[url_for(rel)] = entry
    return dict(sorted(out.items()))


if __name__ == "__main__":
    json.dump(snapshot(sys.argv[1]), open(sys.argv[2], "w"), indent=1, ensure_ascii=False)
