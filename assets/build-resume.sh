#!/bin/bash
# Copy your compiled LaTeX PDF into the portfolio assets folder
set -e
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SRC="$(cd "$SCRIPT_DIR/../.." && pwd)/VALIKALA_SUDESH_DS_1PAGE.pdf"
DEST="$SCRIPT_DIR/VALIKALA_SUDESH_DS_1PAGE.pdf"

if [[ ! -f "$SRC" ]]; then
  echo "Error: $SRC not found"
  echo "Compile VALIKALA_SUDESH_DS_1PAGE.tex first, then run this script."
  exit 1
fi

cp "$SRC" "$DEST"
echo "Copied to $DEST"
