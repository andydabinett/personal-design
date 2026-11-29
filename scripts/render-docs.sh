#!/usr/bin/env bash
# Re-renders docs/previews (type specimen, logo sheet, social cards) from the current tokens.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
shot(){ "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size="$2" --virtual-time-budget=9000 --screenshot="$ROOT/docs/previews/$3" "file://$1" >/dev/null 2>&1; echo "docs/previews/$3"; }
shot "$ROOT/docs/specimens/type-specimen.html" 1600,900 type-specimen.png
shot "$ROOT/docs/specimens/logo-sheet.html" 1600,800 logo-sheet.png
bash "$ROOT/scripts/render-social.sh" >/dev/null
cp "$ROOT/out/linkedin-statement-1200x627.png" "$ROOT/docs/previews/social-linkedin-statement-1200x627.png"
cp "$ROOT/out/linkedin-cover-1080x1350.png" "$ROOT/docs/previews/social-linkedin-cover-1080x1350.png"
cp "$ROOT/out/x-landscape-1600x900.png" "$ROOT/docs/previews/social-x-stat-1600x900.png"
cp "$ROOT/out/linkedin-chart-1080x1350.png" "$ROOT/docs/previews/social-linkedin-chart-1080x1350.png"
cp "$ROOT/out/linkedin-chart-1200x627.png" "$ROOT/docs/previews/social-linkedin-chart-1200x627.png"
cp "$ROOT/out/linkedin-chart-night-1080x1350.png" "$ROOT/docs/previews/social-linkedin-chart-night-1080x1350.png"
echo "social previews copied"
