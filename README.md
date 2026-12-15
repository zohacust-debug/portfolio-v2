# Zoha Hameed portfolio

A single-page portfolio in plain HTML, CSS and JavaScript. No build step.

## Files

- `index.html`: all the content
- `css/style.css`: design, both themes, animations
- `js/main.js`: language switch, theme switch, project filter, case studies, contact form, ZohaBot
- `images/`: photos and screenshots
- `reports/`: full project reports (PDF)
- `files/`: put your CV here as `Zoha-Hameed-CV.pdf` and the Download CV button appears automatically

## Publish on GitHub Pages

1. Open your repository `zohacust-debug.github.io` on github.com.
2. Delete the old `index.html` (open it, then the bin icon, then Commit changes).
3. Choose Add file, then Upload files.
4. Drag everything inside this folder (not the folder itself) into the page.
5. Choose Commit changes.
6. Wait one or two minutes, then open https://zohacust-debug.github.io/ and refresh.

## Edit later

- Text: edit `index.html`. The site is English only. (An Urdu version is built in but switched off; to bring it back, set `URDU = true` near the top of `js/main.js` and remove `hidden` from the `langBtn` button in `index.html`.)
- Contact form: it opens the visitor's email app by default. To receive messages directly,
  create a free form at formspree.io and paste its address into `FORM_ENDPOINT` at the top of `js/main.js`.
- ZohaBot answers: the `BOT` list near the bottom of `js/main.js`.
