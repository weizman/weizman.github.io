#!/bin/sh
# Create a new post:  tools/new-post.sh <section> "<Title>" [YYYY-MM-DD]
#   section: vulnerabilities | research | projects
# URL will be /YYYY/MM/DD/<slug>/ - don't rename the file after publishing.
set -e
cd "$(dirname "$0")/.."
section=$1; title=$2; date=${3:-$(date +%Y-%m-%d)}
case "$section" in vulnerabilities|research|projects) ;; *)
  echo "usage: $0 <vulnerabilities|research|projects> \"<Title>\" [YYYY-MM-DD]" >&2; exit 1;; esac
[ -n "$title" ] || { echo "missing title" >&2; exit 1; }
slug=$(printf '%s' "$title" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g' | cut -c1-60 | sed -E 's/-+$//')
file="_posts/$date-$slug.md"
[ -e "$file" ] && { echo "$file already exists" >&2; exit 1; }
cat > "$file" <<EOF
---
section: $section
title: "$title"
description: ""            # 1-2 sentences; used for search results and social cards
tags: Research,Security     # comma separated, no spaces (see the tag list on the home page)
keywords: ""                # optional
image:                      # optional: a file in content/img/previews/ or a /path or URL
# enabled: false            # uncomment to publish the URL without listing it anywhere
# original_url:             # if this is a copy of something published elsewhere
# original_site:            #   e.g. "Forever Security" - adds a banner and points rel=canonical there
---

Write here.
EOF
echo "$file -> /$(echo "$date" | tr - /)/$slug/"
