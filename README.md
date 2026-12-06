# Daily Press — GitHub Pages Newspaper Portal

A lightweight, responsive newspaper dashboard for:
- Ahmedabad Mirror
- Divya Bhaskar
- Gujarat Samachar
- The Indian Express

## Publish on GitHub Pages

1. Download and unzip `daily-press-github-pages.zip`.
2. Open your existing repository: `Tejaspatel0804.github.io`.
3. Upload `index.html`, `style.css`, and `script.js` to the repository's **root** (same level as your current homepage).
4. If GitHub asks, replace the existing `index.html` only after keeping a backup of your current page.
5. Commit the changes.
6. Open `https://Tejaspatel0804.github.io/` and refresh. If the old page remains, clear the browser cache or wait a few minutes.

## Important publishing and PDF limitations

This is a static GitHub Pages site. It links to the publishers' e-paper pages and attempts to display them in an embedded frame. A publisher may block embedding with browser security headers, require a login/subscription, or use a reader that does not expose a direct PDF URL.

A browser-only GitHub Pages site cannot safely or reliably:
- scrape a publisher's website to extract its PDF;
- bypass subscriptions, logins, paywalls, or access controls;
- guarantee that a PDF can be embedded from a third-party server.

When embedding is blocked, tap **Open publisher reader**. Select the Ahmedabad edition and today's date on the publisher's own site if prompted. The portal does not store or redistribute newspaper PDFs.

## Publisher destinations configured

- Ahmedabad Mirror: https://epaper.ahmedabadmirror.com/
- Divya Bhaskar: https://epaper.divyabhaskar.co.in/
- Gujarat Samachar: https://epaper.gujaratsamachar.com/
- The Indian Express: https://pdf.indianexpress.com/ieepaper/

Publisher URLs and availability can change. If one destination changes, edit the matching `url` in `script.js`.

## Files

- `index.html` — page structure
- `style.css` — responsive visual design and dark mode
- `script.js` — newspaper switching, publisher links, remembered selection and theme
