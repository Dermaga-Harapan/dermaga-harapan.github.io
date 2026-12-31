#!/bin/sh
# Rebuilds the generated pages. Usage: sh _dev/rebuild.sh [new cache version, e.g. 20]
cd "$(dirname "$0")/.."
if [ -n "$1" ]; then sed -i '' -E "s/v=[0-9]+/v=$1/g" index.html _dev/head.html _dev/build/build.py _dev/build/about.py; fi
python3 _dev/build/build.py "$PWD"
python3 _dev/build/contoh.py "$PWD"
python3 _dev/build/gambar.py "$PWD"
python3 _dev/build/sw.py "$PWD"
