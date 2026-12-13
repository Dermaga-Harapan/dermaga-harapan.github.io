#!/bin/sh
# Rebuilds assets/data/engine.js from the app's own TypeScript source in _dev/app-source.
# Needs esbuild: npx esbuild (or set ESBUILD to its path).
cd "$(dirname "$0")/../.."
E=${ESBUILD:-npx esbuild}
{ echo "/* Dermaga Harapan engine: questions, scoring, adaptive order, badges, majors, careers and guidance,"; echo "   bundled unchanged from the app's own source (_dev/app-source). Rebuild with sh _dev/build/engine.sh */"; $E _dev/app-source/src/dh-entry.ts --bundle --format=iife --minify --target=es2019 --legal-comments=none; } > assets/data/engine.js
{ echo "/* Dermaga Harapan: campus search fallback, bundled unchanged from the app's server/curatedCollegeKnowledge.ts. Rebuild with sh _dev/build/engine.sh */"; $E _dev/app-source/src/dhc-entry.ts --bundle --format=iife --minify --target=es2019 --legal-comments=none; } > assets/data/college.js
