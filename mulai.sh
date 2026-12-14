#!/bin/sh
cd "$(dirname "$0")" || exit 1
for PY in python3 python; do
    if command -v "$PY" >/dev/null 2>&1 &&
       "$PY" -c 'import sys; raise SystemExit(0 if sys.version_info >= (3, 9) else 1)' >/dev/null 2>&1; then
        exec "$PY" launcher.py "$@"
    fi
done
echo
echo "Python 3.9 atau lebih baru belum terpasang."
echo "Unduh dari https://www.python.org/downloads/"
echo
if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "https://www.python.org/downloads/"
fi
read -r _
