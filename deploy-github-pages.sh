#!/bin/bash
# Create GitHub repo + push + enable GitHub Pages (requires GitHub CLI: gh)
set -euo pipefail

REPO_NAME="${1:-portfolio}"
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is not installed."
  echo "Install: https://cli.github.com/"
  echo "  macOS: brew install gh"
  echo "Then run: gh auth login"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Not logged in. Run: gh auth login"
  exit 1
fi

if [ ! -d .git ]; then
  git init -b main
  git config user.name "Valikala Sudesh Chandra"
  git config user.email "valikalaisro@gmail.com"
fi

git add -A
if git diff --cached --quiet; then
  echo "Nothing to commit."
else
  git commit -m "Deploy portfolio to GitHub Pages"
fi

if ! gh repo view "$REPO_NAME" >/dev/null 2>&1; then
  gh repo create "$REPO_NAME" --public --source=. --remote=origin --push
else
  git remote add origin "https://github.com/$(gh api user -q .login)/${REPO_NAME}.git" 2>/dev/null || true
  git push -u origin main
fi

gh api -X PUT "repos/$(gh api user -q .login)/${REPO_NAME}/pages" \
  -f build_type=workflow \
  -f source[branch]=main 2>/dev/null || true

echo ""
echo "Done. Site will be live at (after Actions finish, ~1–2 min):"
echo "  https://$(gh api user -q .login).github.io/${REPO_NAME}/"
echo ""
echo "Check deploy status:"
echo "  gh run list --repo $(gh api user -q .login)/${REPO_NAME}"
