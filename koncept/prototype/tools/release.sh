#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
exec node tools/release.mjs "${1:-../release}"
