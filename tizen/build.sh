#!/bin/sh
# Build the Samsung Tizen .wgt for Calm Book (unsigned; installers sign it).
#   ./tizen/build.sh   ->  dist/CalmBook.wgt
set -eu
cd "$(dirname "$0")/.."
OUT=dist
BUILD=$(mktemp -d)
trap 'rm -rf "$BUILD"' EXIT

cp index.html app.js styles.css narration.js "$BUILD"/
cp tizen/config.xml tizen/tizen-keys.js tizen/icon.png "$BUILD"/
mkdir -p "$BUILD/stories" "$BUILD/art" "$BUILD/audio"
cp art/dims.js "$BUILD/art/"
for d in web thumb; do [ -d "art/$d" ] && cp -R "art/$d" "$BUILD/art/"; done
cp art/*.jpg "$BUILD/art/" 2>/dev/null || true
cp audio/*.mp3 "$BUILD/audio/" 2>/dev/null || true

# Tizen needs config.xml at the archive root and no signature files; the
# installer signs the package for the target TV.
STORY_FILES=$(ls stories/*.js 2>/dev/null || true)
for f in $STORY_FILES; do cp "$f" "$BUILD/stories/"; done
{
  printf '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n'
  printf '  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
  printf '  <title>Calm Book</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n'
  printf '  <div id="app"></div>\n  <script>\n    window.STORIES = window.STORIES || [];\n'
  printf '    window.ART = window.ART || {};\n  </script>\n'
  for f in "$BUILD"/stories/*.js; do printf '  <script src="stories/%s"></script>\n' "$(basename "$f")"; done
  printf '  <script src="narration.js"></script>\n  <script src="art/dims.js"></script>\n'
  printf '  <script src="tizen-keys.js"></script>\n  <script src="app.js"></script>\n</body>\n</html>\n'
} > "$BUILD/index.html"

mkdir -p "$OUT"
rm -f "$OUT/CalmBook.wgt"
( cd "$BUILD" && zip -qr -X "$OLDPWD/$OUT/CalmBook.wgt" . -x '*.DS_Store' )
echo "Built $OUT/CalmBook.wgt ($(du -h "$OUT/CalmBook.wgt" | cut -f1))"
echo "Sign for a TV: tizen package -t wgt -s <profile> -o signed -- $OUT/CalmBook.wgt"
