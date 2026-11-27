# Snehal Khandelwal — Portfolio Website

Responsive single-page portfolio designed for GitHub Pages.

## Features
- Dark premium visual style with responsive layout
- Experience, education, skills and contact sections
- In-browser Python DCF editor powered by Pyodide
- Interactive n8n-style workflow explainer and downloadable sample workflow JSON
- Live DCF sensitivity calculator

## Review before publishing
- Verify every experience statement and date.
- Confirm the phone number and email are intended for public display.
- Add a final CV PDF later if you want to offer it as a download. No CV download button is included yet.

## Publish on GitHub Pages
1. Sign in to GitHub as `snehalkhandelwal1`.
2. Create a **public** repository named exactly `snehalkhandelwal1.github.io`.
3. Upload the contents of this folder to the repository root (not the ZIP file itself).
4. Go to **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
6. After GitHub Pages publishes, the site should be available at `https://snehalkhandelwal1.github.io`.

## Demo limitations
- Python runs locally in each visitor's browser through Pyodide; it needs an internet connection to load the runtime. Code is not sent to a server.
- The n8n diagram is an interactive explainer and the JSON is a sample importable workflow. It is not connected to a live n8n instance.
- The DCF sensitivity calculator is illustrative only, not investment advice or a full valuation model.


## Latest update
- Full-name navigation branding: Snehal Khandelwal.
- DCF model accepts five annual FCFF inputs, calculates explicit-period PV and Gordon Growth terminal value, includes cash / non-operating asset / debt adjustments to derive equity value, optionally calculates implied value per share, displays a year-wise DCF schedule, and generates a dynamic WACC / terminal-growth sensitivity matrix.
- The model accepts negative forecast FCFF and validates that WACC exceeds terminal growth.
