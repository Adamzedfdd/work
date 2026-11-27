#!/usr/bin/env bash
# Run every advanced lab; each asserts a certificate (bound = optimum, KKT, or known optimum).
set -euo pipefail
cd "$(dirname "$0")"
for f in adv*.py; do echo "=== $f ==="; python3 "$f"; echo; done
