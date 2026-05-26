# Valikala Sudesh Chandra — Portfolio Website

A professional monochrome portfolio synthesizing content from all resume variants (Data Science, AI/ML, GenAI, Data Engineering, Conversational AI, and more).

## Resume PDF

Uses `VALIKALA_SUDESH_DS_1PAGE.pdf` in `assets/` (copied from your LaTeX build).

After recompiling the `.tex` file:

```bash
./portfolio-website/assets/build-resume.sh
```

## Open locally

```bash
cd portfolio-website
python3 -m http.server 8080
# Then visit http://localhost:8080
```

## Structure

```
portfolio-website/
├── index.html      # Single-page portfolio
├── css/style.css   # Styles (classic B&W theme)
├── js/main.js      # Particles, animations, nav
└── README.md
```

## Features

- Classic black & white aesthetic with Pac-Man “eat to unlock” sections
- **Why Teams Hire Me** — startup/recruiter value pitch
- **60-second elevator pitch** modal + copy-email
- Level progress rail, tech marquee, company trust strip
- Social sharing meta tags (LinkedIn, Twitter)
- Responsive layout with floating hire CTA

## Deploy

## Deploy (public link)

See **[DEPLOY.md](./DEPLOY.md)** — run `./deploy-github-pages.sh` after `gh auth login`.

Live URL: **https://Sudesh-chandra.github.io/portfolio/**  
GitHub: **https://github.com/Sudesh-chandra/portfolio**
