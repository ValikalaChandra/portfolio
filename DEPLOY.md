# Deploy to GitHub Pages

Your portfolio is already a **git repo** with a deploy workflow. You only need to log in to GitHub once, then run one script.

## Quick deploy (~3 minutes)

### 1. Install GitHub CLI (if needed)

```bash
brew install gh
```

Or download from https://cli.github.com/

### 2. Log in to GitHub

```bash
gh auth login
```

Choose: **GitHub.com** → **HTTPS** → authenticate in browser.

### 3. Deploy

```bash
cd /Users/valikala.chandra/Desktop/resume/portfolio-website
./deploy-github-pages.sh
```

This creates a public repo named **`portfolio`**, pushes your site, and enables GitHub Pages.

### 4. Your live URL

After the Actions workflow finishes (~1–2 minutes):

```
https://YOUR_GITHUB_USERNAME.github.io/portfolio/
```

Check status:

```bash
gh run list --repo YOUR_GITHUB_USERNAME/portfolio
```

---

## Manual deploy (no `gh` CLI)

1. Create a new repo on https://github.com/new named **`portfolio`** (public, no README).
2. Run:

```bash
cd /Users/valikala.chandra/Desktop/resume/portfolio-website
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Re-run the workflow under **Actions** tab if needed.

---

## Update the site later

```bash
cd /Users/valikala.chandra/Desktop/resume/portfolio-website
# edit files, then:
git add -A && git commit -m "Update portfolio"
git push
```

GitHub Actions redeploys automatically on every push to `main`.
