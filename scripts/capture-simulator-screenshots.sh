#!/usr/bin/env bash
# Capture real 4K Apple TV Simulator screenshots directly into public/screenshots/
# Usage on macOS with Xcode tvOS Simulator booted and HATV running:
#   ./scripts/capture-simulator-screenshots.sh dashboard
#   ./scripts/capture-simulator-screenshots.sh cameras
#   ./scripts/capture-simulator-screenshots.sh energy
#   ./scripts/capture-simulator-screenshots.sh ambient

set -euo pipefail
NAME="${1:-dashboard}"
OUT_DIR="$(cd "$(dirname "$0")/.." && pwd)/public/screenshots"
mkdir -p "$OUT_DIR"

xcrun simctl io booted screenshot --type=png "$OUT_DIR/${NAME}.png"
echo "Saved $OUT_DIR/${NAME}.png"
