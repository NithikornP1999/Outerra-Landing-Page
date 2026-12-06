# Outerra Travel website

A static multi-page site (HTML, CSS, plain JavaScript) with English/Thai switching. No build step is needed. Upload the whole folder to any web host (Netlify, Vercel, cPanel, GitHub Pages…).

## Pages

| Page | File |
|---|---|
| Home (hero, search, how it works) | `index.html` |
| Destinations 2027 | `destinations.html` |
| 2027 departure calendar | `calendar.html` |
| Travel styles | `styles.html` |
| About us (story, testimonials, partners) | `about.html` |
| FAQ | `faq.html` |
| Contact / inquiry form | `contact.html` |
| Payment (online payment reserved) | `payment.html` |
| Oman program 2027 (detail page) | `oman.html` |

The menu, footer and icons live in one place, `js/layout.js`, and are shared by every page.

To link straight to Thai, add `?lang=th` to any page address.

## What to edit

| What | Where |
|---|---|
| **Trips, dates, seats, prices** | Your Google Sheet. See `google-sheet/README.md` |
| Instagram, LINE OA, phone, email, TAT licence | `js/data.js` → `contact` |
| Oman program page (itinerary, highlights, included, packing…) | `js/programs/oman.js` (dates and price stay in `js/data.js`) |
| Testimonials, partner names | `js/data.js` |
| All other text (English and Thai) | `js/i18n.js` (same key in `en` and `th`) |
| Stats on the home page | `index.html`, search for `class="stats"` |
| Colours and fonts | top of `css/styles.css` |

### Adding LINE OA later

In `js/data.js`, fill in `lineId` (e.g. `"@outerra"`) and `lineUrl` (your add-friend link). LINE buttons then appear across the site: the header, mobile menu, floating button, contact card and footer. To show your QR code, replace the placeholder in `contact.html` (search for `qr-placeholder`).

### Online payment

`payment.html` has a reserved block (search for `RESERVED: ONLINE PAYMENT`). When you sign up with a payment provider (Omise, 2C2P, GB Prime Pay, Stripe…), put their checkout button inside `#paymentWidget`.

### Receiving inquiries

Create a free form at [Formspree](https://formspree.io) and paste its URL into `formEndpoint` in `js/data.js`. Until you do, the form shows a thank-you message but **nothing is sent**.

## Still placeholders

- Trip prices, dates and seats (until your Google Sheet is connected)
- Testimonials, partner logos and the home-page stats
- Stock photos from Unsplash for Italy, Spain, Romania, Georgia, India, Greece, Tajikistan and several page banners. Replace them with your own in `assets/img/`.
