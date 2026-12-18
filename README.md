# CD3 Construction & Renovation website

## Quick edits (no coding)
Open **content.js**, click the pencil icon, change the text inside the quote marks, then click **Commit changes**. The live site updates in about a minute.

In content.js you can change:
- Contact info: phone, email, license number, form link
- Project ideas (Projects page)
- FAQ questions and answers
- Services, bid details, the 5 steps
- Service-area towns
- About page values

Rules of thumb:
- Keep every quote mark `"`, comma `,` and bracket `[ ]` in place.
- Copy an existing line to add a new one; delete a whole line to remove one.
- If the page goes blank after an edit, a quote or comma is missing. Undo it from the file's **History**.

## Headlines and paragraphs
Page headlines and the About us / About the owner paragraphs are in **index.html**. Use Ctrl+F (Cmd+F) to find the sentence, edit the words between the tags, and commit.

## Photos
Upload a photo into the **img** folder (Add file > Upload files). Use a simple name like `kitchen-oak-park.jpg`, then use that name (without `.jpg`) in content.js.
- Owner photo: replace `img/connor.jpg` with a new file of the same name.
- Logo: `img/logo-mark.svg` (menu bar), `img/logo-full.svg` (footer). Browser icon: `img/favicon.svg`, `img/favicon-32.png`, `img/apple-touch-icon.png`. Link preview image: `img/social-card.png`.

## Contact form
Requests from "Get a free site visit" go to Netlify: open the project, then Forms > site-visit. Email alerts are set under Form notifications.
