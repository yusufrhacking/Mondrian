#!/bin/bash
set -e

echo "Building Mondrian site..."

# Build Astro site
echo "Building Astro main site..."
cd astro
npm ci
npm run build
cd ..

# Create dist directory
mkdir -p dist

# Copy Astro output
cp -r astro/dist/* dist/

# Build Quartz (when ready)
# echo "Building Quartz notes..."
# cd quartz
# npm ci
# npx quartz build
# cp -r public/* ../dist/notes/
# cd ..

echo "Build complete! Output in ./dist"
