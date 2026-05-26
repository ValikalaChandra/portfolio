#!/bin/bash
# Deploy portfolio to GitHub Pages — https://github.com/Sudesh-chandra
set -euo pipefail

GITHUB_USER="Sudesh-chandra"
REPO_NAME="${1:-portfolio}"
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

REMOTE_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
SITE_URL="https://${GITHUB_USER}.github.io/${REPO_NAME}/"

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is not installed."
  echo "Install: https://cli.github.com/  (brew install gh)"
  echo "Then run: gh auth login"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Not logged in. Run: gh auth login"
  echo "Use the GitHub account: ${GITHUB_USER}"
  exit 1
fi

LOGGED_IN="$(gh api user -q .login)"
if [ "${LOGGED_IN,,}" != "${GITHUB_USER,,}" ]; then
  echo "Warning: logged in as '${LOGGED_IN}', expected '${GITHUB_USER}'."
  echo "Run: gh auth logout && gh auth login"
  read -r -p "Continue anyway? [y/N] " ans
  [[ "${ans,,}" == "y" ]] || exit 1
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

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

if ! gh repo view "${GITHUB_USER}/${REPO_NAME}" >/dev/null 2>&1; then
  gh repo create "${REPO_NAME}" --public --source=. --remote=origin --push
else
  git push -u origin main
fi

echo ""
echo "Enable GitHub Pages (one-time):"
echo "  https://github.com/${GITHUB_USER}/${REPO_NAME}/settings/pages"
echo "  → Build and deployment → Source: GitHub Actions"
echo ""
echo "Your site (after Actions finish, ~1–2 min):"
echo "  ${SITE_URL}"
echo ""
echo "Check deploy:"
echo "  gh run list --repo ${GITHUB_USER}/${REPO_NAME}"
