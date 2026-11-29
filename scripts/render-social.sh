#!/usr/bin/env bash
# Renders every social/*-WxH.html to out/<name>.png with headless Chrome (true font rendering + CSS blend modes).
# For linkedin-chart-*.html, also dumps the DOM and warns (does not fail) if the layout check reports wrapping or overflow.
# Usage: npm run render:social   (set CHROME=/path/to/chrome if google-chrome is not on PATH)
set -euo pipefail
cd "$(dirname "$0")/../social"
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
mkdir -p ../out
for f in *-[0-9]*x[0-9]*.html; do
  name="${f%.html}"; size="${name##*-}"; w="${size%x*}"; h="${size#*x}"
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --window-size="$w,$h" --virtual-time-budget=9000 --screenshot="../out/$name.png" "file://$PWD/$f" >/dev/null 2>&1
  echo "out/$name.png"
  case "$f" in
    linkedin-chart-*.html)
      tmp="$(mktemp)"
      "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
        --window-size="$w,$h" --virtual-time-budget=9000 --dump-dom "file://$PWD/$f" >"$tmp" 2>/dev/null || true
      if grep -q 'data-layout-check="fail"' "$tmp"; then
        errs="$(sed -n 's/.*data-layout-errors="\([^"]*\)".*/\1/p' "$tmp" | head -1)"
        echo "LAYOUT CHECK WARNING: $f — ${errs:-unknown layout issue}" >&2
      elif ! grep -q 'data-layout-check="ok"' "$tmp"; then
        echo "LAYOUT CHECK WARNING: $f — no data-layout-check attribute (chart may not have rendered in time)" >&2
      fi
      rm -f "$tmp"
      ;;
  esac
done
