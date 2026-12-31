# Ian Gobo Foundation website — administrator setup

## Website pages
- `index.html` — Home page, programme summary, dates and moving programme-highlight rail.
- `about.html` — Founder and foundation introduction.
- `register.html` — Registration information and link to the official Microsoft Form.

## Official registration form
The Register navigation link and homepage registration buttons open:

`https://forms.cloud.microsoft/r/jpKJgFfMeL`

The registration-page button reads this destination from `site-config.js`. Keep the URL exact when updating it. All registration links must use the same official destination.

## Add more photo-history images
The moving vertical highlight rail uses the supplied founder portrait and programme flyer. To add approved foundation/community photos, place the image files in `assets/` and add corresponding `.rail-card` entries inside `.event-rail` in `index.html`.

## Publish
This is a static website using plain HTML, CSS and JavaScript. Upload the contents of this folder to the root of your GitHub repository. On Render, create a Static Site, set the Publish Directory to `.`, and leave the Build Command blank. Keep `assets/` alongside the HTML files.

## Moving highlight rail
The vertical cards cycle automatically, with the centre card enlarged. Touch and hold to pause on mobile, hover to pause on desktop, and release/move away to resume. Arrow keys work when the rail is focused. No visible “Hold to pause” instruction is displayed.

## Programme dates
- 4 January 2027 — Nomination forms due.
- 5–6 January 2027 — Interviews and assessment.
- 10 January 2027 — Starter pack awards.
