#!/bin/sh
# Build the site exactly like GitHub Pages does (github-pages gem, Jekyll 3.10) into ./_site,
# then verify no URL / SEO regression against tools/baseline.
#   tools/build.sh          build + check
#   tools/build.sh serve    build + serve on http://localhost:4000
set -e
cd "$(dirname "$0")/.."
docker build -q -t ghp-local tools >/dev/null
docker run --rm -e PAGES_REPO_NWO=weizman/weizman.github.io -e PAGES_DISABLE_NETWORK=1 \
  -e BUNDLE_GEMFILE=/gems/Gemfile -e JEKYLL_ENV=production \
  -v "$PWD/tools/build.rb:/build.rb:ro" -v "$PWD:/src:ro" -v "$PWD/_site:/out" \
  ghp-local ruby /build.rb /src /out 2>&1 | grep -vE "faraday-retry|GitHub Metadata|^\s*$" || true
python3 tools/check_urls.py _site
if [ "$1" = serve ]; then cd _site && python3 -m http.server 4000; fi
