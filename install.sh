#!/usr/bin/env bash
set -euo pipefail

PACKAGE_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

usage() {
  echo "Usage: ./install.sh <target-ai-kit-directory>"
  echo ""
  echo "Copies skill/, commands/, agents/, and rules/ into the target directory."
}

if [ "${1:-}" = "" ]; then
  echo "Error: missing target directory."
  usage
  exit 1
fi

TARGET_DIR="$1"

if [ ! -d "$TARGET_DIR" ]; then
  echo "Error: target directory does not exist: $TARGET_DIR"
  exit 1
fi

for dir in skill commands agents rules; do
  if [ ! -d "$PACKAGE_ROOT/$dir" ]; then
    echo "Error: package directory missing: $dir"
    exit 1
  fi
done

echo "Installing solana-liquidity-copilot into: $TARGET_DIR"

for dir in skill commands agents rules; do
  destination="$TARGET_DIR/$dir"
  mkdir -p "$destination"
  cp -R "$PACKAGE_ROOT/$dir/." "$destination/"
  echo "Copied $dir/ -> $destination/"
done

echo "Success: solana-liquidity-copilot skill files installed."
echo "No external downloads were performed."
