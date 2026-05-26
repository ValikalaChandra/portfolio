# Deploy to GitHub Pages

**GitHub account:** [Sudesh-chandra](https://github.com/Sudesh-chandra)  
**Live URL (after deploy):** https://Sudesh-chandra.github.io/portfolio/

---

## Deploy in 3 steps

### 1. Log in to GitHub CLI

```bash
brew install gh   # if needed
gh auth login
```

Sign in as **Sudesh-chandra** (GitHub.com → HTTPS → browser).

### 2. Run deploy script

```bash
cd /Users/valikala.chandra/Desktop/resume/portfolio-website
./deploy-github-pages.sh
```

This creates the repo **https://github.com/Sudesh-chandra/portfolio** and pushes your site.

### 3. Enable Pages (first time only)

Open: https://github.com/Sudesh-chandra/portfolio/settings/pages  

Set **Build and deployment → Source** to **GitHub Actions**.

Wait ~1–2 minutes. Your portfolio will be at:

### https://Sudesh-chandra.github.io/portfolio/

---

## Manual push (without `gh`)

1. Create repo: https://github.com/new  
   - Name: `portfolio`  
   - Public  
   - Do **not** add README  

2. Push:

```bash
cd /Users/valikala.chandra/Desktop/resume/portfolio-website
git remote add origin https://github.com/Sudesh-chandra/portfolio.git
git push -u origin main
```

3. Enable **GitHub Actions** as the Pages source (link above).

---

## Update later

```bash
git add -A && git commit -m "Update portfolio" && git push
```

Every push to `main` redeploys automatically.
