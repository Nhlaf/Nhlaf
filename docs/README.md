# Personal portfolio website — revised original design

This folder contains the **revised version of my original portfolio website**, based on my supplied `PORTFOLIO_FAITH.zip`. The site's original layout, animations, navigation, project filters, detail dialogs, and profile photo are preserved. Project details and credentials have been reviewed to reflect my current work.

## Explore the code

- `index.html`: page structure, navigation, and contact/CV links
- `src/style.css`: original visual design and responsive styling
- `src/app.js`: project filtering, modals, animations, and rendering
- `src/data.js`: professional summary, eight projects (six personal and two collaborative), experience, skills, and nine certifications/training credentials
- `images/faith-photo.svg`: compressed image of the original profile photograph

The site uses static JavaScript data, so it **does not need a FastAPI server**. Project links point to real repositories and differentiate documented tests/screenshots from unverified service integrations.

## How to preview

Open `index.html` in your browser, or start a local static server from the repository's `docs/` folder:

```bash
python -m http.server 8000 --directory docs
```

Then visit `http://localhost:8000/`.

## Optional: publish with GitHub Pages

In the repository's [GitHub Pages settings](https://github.com/Nhlaf/Nhlaf/settings/pages), choose **Deploy from a branch**, select **main** and **/docs**, and save. Once GitHub reports a successful Pages deployment, share its actual URL (usually `https://nhlaf.github.io/Nhlaf/`) on your CV and LinkedIn.

The previous experimental GitHub Pages workflow was removed. GitHub Pages has **not been confirmed enabled/live**, and this repository's profile README remains independent.

## Maintenance

- Edit career information, repositories and credential links in `src/data.js`.
- Replace the **CV available on request** link with your current CV only when you are ready to publish it.
- Update testing status when a project has been verified end-to-end.
- Do not commit API keys, private employer code or confidential records.
