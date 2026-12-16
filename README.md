# Carvilla — Car Dealership Website

A complete, professional, responsive car dealership website for the Pakistani market.
Pure HTML + CSS + vanilla JavaScript — **no frameworks, no CDN, no build step**, so it
works by simply opening `index.html` (including from `file://`) and deploys anywhere
static files are served (e.g. GitHub Pages).

## Features

- **Sticky navigation** with mobile hamburger menu and smooth-scroll sections
- **Hero** with live car search (brand / model / body / city) and dealership stats
- **Services** — dealership, repair warranty, insurance & financing
- **Featured cars** section (hand-picked cars from the catalogue)
- **Full inventory — 18 cars** (Toyota, Honda, Suzuki, Kia, Hyundai, MG, Haval,
  Changan) with brand, model, year, realistic PKR price (Lakh/Crore formatting),
  fuel, transmission, mileage, engine, power, seats, body type and city
- **Search + filters + sort** — text search, brand, body type, fuel, transmission,
  max-price range; sort by price, year, mileage or featured; live result count,
  reset button and a friendly empty state
- **Car detail modal** — full spec table, description, and an interactive
  **finance/EMI calculator** (down-payment slider + term, 18% p.a. estimate)
- **Favourites** — heart any car; saved in `localStorage`
- **Why Choose Us**, brand strip, and **customer testimonials**
- **Contact form** with client-side validation (name, email, Pakistani mobile,
  message), inline error messages and a success confirmation — no backend, no data
  leaves the browser
- **Newsletter signup** with email validation, toast notifications, back-to-top button
- **No copyrighted/external images** — every car is an inline SVG illustration drawn
  in code (`carSVG()` in `js/app.js`), coloured per car
- Fully **responsive** (mobile → desktop), accessible labels, keyboard support
  (Esc closes the modal), `prefers-reduced-motion` respected

## How to Run

```bash
# Option 1: just open the file
open index.html            # macOS   (or double-click it)

# Option 2: local server
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tests

The filtering/sorting/pricing/validation logic in `js/app.js` is pure and exported
for Node (via a `module.exports` guard):

```bash
node carvilla.test.js
```

13 tests cover catalogue completeness, PKR formatting, search, every filter,
price ranges, combined filters, all sort orders, EMI calculation, contact-form
validation and the SVG generator.

## Project Structure

```
index.html          # Complete site (all sections)
css/style.css       # All styling — responsive, no framework
js/app.js           # Car data (18 cars) + filter/sort/EMI/validation logic + UI
carvilla.test.js    # Node test suite for the JS logic
README.md           # This file
```

## Original Version

The original site is kept untouched at **`html/carvilla1.0.html`** (with its
`css/stylecar.css`, `java script/script.js` and `Assets/`). It had the services,
featured supercars, 8 new cars in USD, brand logos and testimonials — all
hot-linked from external image sites — but no search, filters, car details,
contact form or footer. This new root-level site completes it professionally:
the same sections and spirit (services, featured cars, brands, the same three
customer reviews), rebuilt for Pakistan with PKR pricing, a searchable
18-car inventory, detail views with financing, and zero external images.
Nothing from the original was deleted.

## Notes

- Prices/mileages are realistic indicative demo listings, not live inventory.
- The contact and newsletter forms are front-end demos; connect them to a
  backend/Formspree/etc. to receive real enquiries.
