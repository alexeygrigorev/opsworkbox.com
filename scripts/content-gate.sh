#!/bin/sh
# Usage: scripts/content-gate.sh [files...] (defaults to all collection pages).
set -eu
stylint_path=$(command -v stylint) || {
  echo "Install stylint with its slop extra before running the content gate." >&2
  exit 1
}
python=${STYLINT_PYTHON:-$(dirname "$(realpath "$stylint_path")")/python}
exec "$python" "$(dirname "$0")/content-gate.py" "$@"
