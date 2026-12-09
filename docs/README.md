# Portfolio website (GitHub Pages-ready)

This directory contains the **static public portfolio** of Faith Nhlamulo Kubayi. It was rebuilt from the user's uploaded `PORTFOLIO_FAITH.zip` to improve factual accuracy and deployability.

## Why a static version?

The original HTML/JavaScript application tried to load every project from a FastAPI backend at `http://localhost:8000`. GitHub Pages cannot host a Python/FastAPI process, so that design would show empty project sections when published. The new site uses static HTML and links to real repositories; it requires no API keys or backend.

## What changed?

- Removed unsupported claims of deployed SageMaker endpoints, Bedrock integrations, an AWS data lake and measured business impact that could not be verified from the available portfolio repositories.
- Replaced the outdated GitHub account URLs with actual `https://github.com/Nhlaf` repository links.
- Added problem → solution → evidence descriptions for six personal projects, plus two clearly labelled organisation-owned collaborative repositories.
- Added real screenshots from relevant GitHub repositories and the issuer-hosted Credly artwork.
- Retained education, previous BI internship and AI internship experience without overstating dates or responsibilities.
- Removed public phone-number display, submission storage and automatic CV publication to reduce personal information exposure.
- Avoided `localhost` dependencies and contact forms that cannot submit on GitHub Pages.
- Made the mobile navigation responsive and keyboard accessible, including reduced-motion support.

## Publish on GitHub Pages

The source lives in the special GitHub profile repository **Nhlaf/Nhlaf** under `docs/`.

1. Open [repository settings](https://github.com/Nhlaf/Nhlaf/settings/pages).
2. Under **Build and deployment**, choose **GitHub Actions** as the source (not Deploy from a branch).
3. Open [the portfolio deployment workflow](https://github.com/Nhlaf/Nhlaf/actions/workflows/deploy-portfolio.yml) and select **Run workflow → main → Run workflow**.
4. The workflow publishes the `docs/` folder. The expected site address is `https://nhlaf.github.io/Nhlaf/`; confirm the deployment has succeeded before sharing it.

This configuration does not replace your GitHub profile README.

## Preview locally

```bash
python -m http.server 8000 --directory docs
```

Open `http://localhost:8000`. The page has no dependencies on a server API (but issuer images and Google Fonts use public HTTPS URLs).

## Factual accuracy and ongoing maintenance

Project details are based on the user's public portfolio repositories and prior documented checks **as of December 2026**. They are not claims of a live production service. Some projects show UI screenshots/build checks without completed end-to-end integrations; this is stated in each description. Update the text whenever a project moves from prototype to a verified working demo.

This repo contains a public portfolio presentation, not a collection of company-owned source files. Collaborative projects are linked only.
