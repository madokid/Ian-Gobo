# Ian Gobo Foundation website — administrator setup

## Website pages
- `index.html` — Home page, programme summary, dates and moving photo history.
- `about.html` — Founder and foundation introduction.
- `register.html` — Registration page that opens the Google Form.

## Set or change the Google Form link
1. Create or open the foundation's Beneficiary Google Form in Google Forms.
2. Copy the form's responder link (the link beneficiaries should use, not the edit link).
3. Open `site-config.js`.
4. Replace `PASTE_THE_FOUNDATION_GOOGLE_FORM_URL_HERE` with the copied link, keeping the quotation marks. Example:

   `googleFormUrl: "https://docs.google.com/forms/d/e/FORM_ID/viewform"`

5. Save the file and redeploy the website.

The Register button on the website will then open the updated Google Form. To change the form later, repeat these steps and redeploy.

**Important:** This is a static three-page website. The form destination is administrator-editable through `site-config.js`, but changing it requires access to the website files and a redeployment. A browser-based shared admin dashboard would require a hosting/backend service and administrator authentication.

## Add more photo-history images
The current photo history uses the supplied founder portrait and supplied programme flyer only. To add real foundation/community photos, place the image files in `assets/` and add new `<figure class="photo-card">...</figure>` entries inside `.photo-track` in `index.html`. Add the same sequence twice so the vertical animation loops smoothly. Use real photos approved by the foundation.

## Publish
Upload the contents of this folder to your static hosting provider. Keep the folder structure, including `assets/`, unchanged.


## Home page event emphasis
The home page now leads with the 60 starter packs announced to mark Dr. Ian Abraham Gobo's 60th birthday and retirement from the Rivers State Government Civil Service. The vertical programme-highlight cards cycle automatically; the card at the centre becomes larger. Touch and hold, or hover with a mouse, to pause the movement. Arrow keys can also move between cards when the highlight panel is focused.

The event details taken from the supplied flyer and included on the site are:
- 60 starter packs for qualified beneficiaries.
- 60th Birthday & Retirement — Rivers State Government Civil Service.
- Dr. Ian Abraham Gobo.
- January 2027 dates: 4 January (nomination forms due), 5–6 January (interviews and assessment), and 10 January (starter pack awards).
