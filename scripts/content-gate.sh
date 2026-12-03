#!/bin/sh
# Refuse to publish collection pages that fail the editorial gate.
# Usage: scripts/content-gate.sh [files...]   (defaults to every collection page)
# Each file must pass `stylint` and score <= 0.18 with `slop-detect`.
# Both tools run locally (they are not installed in CI).
set -u
threshold=0.18
[ $# -gt 0 ] || set -- $(find _workflows _guides _compare -name '*.md' 2>/dev/null | sort)
[ $# -gt 0 ] || { echo "no collection pages"; exit 0; }
status=0
for f in "$@"; do
  score=$(slop-detect --score-only --threshold "$threshold" "$f" 2>/dev/null)
  slop_ok=$?
  stylint "$f" >/dev/null 2>&1
  style_ok=$?
  if [ "$slop_ok" -eq 0 ] && [ "$style_ok" -eq 0 ]; then
    echo "PASS $f slop=$score"
  else
    echo "FAIL $f slop=$score stylint=$([ "$style_ok" -eq 0 ] && echo ok || echo findings)"
    status=1
  fi
done
exit $status
