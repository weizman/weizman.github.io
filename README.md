# weizmangal.com

Personal site of Gal Weizman. Plain Jekyll on GitHub Pages: no theme, no build pipeline, no npm.

## Add content

| What | How |
|---|---|
| A post | `tools/new-post.sh research "My Title"` → edit the new file in `_posts/`, commit, push. Sections: `vulnerabilities`, `research`, `projects`. |
| A copy of a post published elsewhere | Same as above plus `original_url:` and `original_site:` in the front matter. That adds an "Originally published on…" banner and points `rel=canonical` at the original. For X threads also set `original_canonical: false`, so the blog copy keeps its own canonical. |
| Press coverage | Add an entry to `_data/media.yml` (title, outlet, date, url, research, products, optional cover image in `content/img/media/`). |
| A talk, podcast or interview | Add an entry to `_data/videos.yml` (title, kind, venue, date, url, youtube_id). |
| A project | Add an entry to `_data/projects.yml`. |
| Images | `content/img/…`, referenced as `/content/img/…`. |

## For AI agents (generated, nothing to maintain)

`/llms.txt` (site index), `/llms-full.txt` (every post as text), `/posts.json`, `/media.json`, `/videos.json`,
plus schema.org JSON-LD on every page. All are built from the posts and `_data/`, so they stay current automatically.

## Preview & safety check

```sh
tools/build.sh          # builds exactly like GitHub Pages (Docker) and runs the URL/SEO check
tools/build.sh serve    # same, then serves http://localhost:4000
```

`tools/check_urls.py` compares the build against `tools/baseline/`, a snapshot of every URL the
site served before the 2026 redesign. It fails if any old URL disappears, if a PoC/asset file
changes by a single byte, if a page's title/description/keywords/canonical changes, or if a
path would shadow one of the other `weizman/*` GitHub Pages projects (`/ProtoTree/`, `/shield/`, …).
Deliberate changes go in `tools/baseline/allowed-changes.json` with a reason.

**Never rename files in `_posts/`, and never change `permalink` or `markdown` in `_config.yml`.**
Post URLs and heading anchors depend on them. (The old posts are all named `2020-02-02-*.md`, and their
real date comes from `date:` in the front matter. That looks odd, but it's what their live URLs are built from.)

`/public/` holds live PoC files referenced from write-ups. Don't touch them.
