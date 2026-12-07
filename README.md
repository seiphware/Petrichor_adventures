# Petrichor Adventures

A responsive, single-page safari travel website for Petrichor Adventures. Built with plain HTML, CSS, and JavaScript so it can be hosted on GitHub Pages or any static web host.

## Preview locally

Open `index.html` in a browser, or start a local static server from the repository root:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Before launch

- In `script.js`, replace `YOUR_BOOKING_EMAIL@example.com` in `BOOKINGS_EMAIL` with the business's real booking address. The inquiry form validates the visitor's details and opens a pre-filled email draft; the website does not send or store form submissions.
- Review destination descriptions and all business details for accuracy.
- The photos are loaded from Unsplash and the typefaces from Google Fonts, so those assets require an internet connection.
- To publish with GitHub Pages, open the repository's **Settings → Pages**, choose the `main` branch and `/ (root)` as the source, then save.

## Included

- Responsive safari landing page with destinations, travel approach, inquiry form, FAQs, and footer.
- Mobile navigation with accessible expanded state.
- Keyboard skip link, semantic headings, image descriptions, and reduced-motion support.
