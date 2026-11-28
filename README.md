# Snehal Khandelwal — Portfolio Website

Responsive single-page portfolio for GitHub Pages.

## Features
- Full-name, text-only branding; no profile photograph or avatar is used anywhere in the site.
- Professional experience, education, capabilities and contact sections.
- Writing & Research section with filters for two WICASA newsletter publications and three unpublished independent drafts.
- Dedicated reading pages for all three supplied unpublished drafts.
- Publication-detail pages for the March 2025 AI/automation article (Manthan, pp. 22–23) and April 2025 Gensol/corporate-governance article (Manthan, pp. 28–31). Original newsletter scans are intentionally not embedded so the portfolio remains free of profile photos.
- In-browser Python DCF editor powered by Pyodide.
- Interactive n8n-style workflow explainer and downloadable sample workflow JSON.
- Five-input interactive DCF explorer (Year 1 FCFF, initial growth, high-growth period, terminal growth and WACC).

## Review before publishing
- Verify every experience statement and date.
- Confirm phone number and email are intended for public display.
- The SpaceX and Jane Street drafts contain time-sensitive market / regulatory assertions. Review and update them before treating them as current research.
- The two WICASA items are identified as published; the other three articles are explicitly labelled unpublished drafts.

## Publish on GitHub Pages
1. Sign in to GitHub as `snehalkhandelwal1`.
2. Open the existing public repository `snehalkhandelwal1.github.io`.
3. Upload the contents of this folder to the repository root, including the `articles` folder (not the ZIP file itself).
4. Replace the existing files when prompted.
5. Go to **Settings → Pages** and confirm deployment from `main` and `/(root)`.
6. After deployment, the site should be available at `https://snehalkhandelwal1.github.io`.

## Demo limitations
- Python runs in each visitor's browser through Pyodide and requires an internet connection to load. Code is not sent to a server.
- The n8n diagram is an interactive explainer, not a live n8n integration.
- The DCF explorer is illustrative only, not investment advice or a full valuation report.
