#!/usr/bin/env bash
# Run every lab; each one asserts its own results against a solver or known answer.
set -euo pipefail
cd "$(dirname "$0")"
for f in lab*.py; do echo "=== $f ==="; python3 "$f"; echo; done
