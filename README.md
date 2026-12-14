# Services

One-page freelance services site for FemBoyGamerTechGuy (AI-assisted development and hands-on QA testing, based in Romania). Plain HTML, CSS and JavaScript — no frameworks, no build step, no external requests. Files: `index.html`, `style.css`, `script.js`, `404.html`, `.nojekyll`.

The site is bilingual (English default, Romanian via the `RO`/`EN` button in the header) and has a light/dark theme toggle in the header. The chosen language and theme are saved in `localStorage` and re-applied on the next visit; without JavaScript the page stays in English with the system colour scheme, and the email address is not shown. Translations live in `data-ro` attributes on each element; `script.js` swaps the text, the `mailto` body and `<html lang>`, so the contact email still never appears whole in the HTML.

To publish it with GitHub Pages: open the repo on GitHub, go to **Settings → Pages**, under "Build and deployment" set **Source** to "Deploy from a branch", pick the **main** branch and the **/ (root)** folder, then save. The site is then served at https://FemBoyGamerTechGuy.github.io/Services/ (it may take a minute or two to go live). No further configuration is needed: all links and asset paths are relative, `.nojekyll` skips Jekyll processing, and `404.html` is used as the custom not-found page.
