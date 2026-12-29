# SND Impressions — Corporate Website (Frontend Phase)

A multi-page B2B corporate website for **SND Impressions**, specialising in corporate printing, corporate gifting, merchandising, and branding solutions.

## Technology Stack
- **HTML5** (Semantic, accessible markup)
- **CSS3** (Custom properties in `assets/css/variables.css`, responsive layouts)
- **Vanilla JavaScript** (Modular ES5/ES6 IIFEs, no frameworks)
- **GSAP + ScrollTrigger** (Scroll & hero entrance animations, respecting `prefers-reduced-motion`)
- **Google Fonts** (`Space Grotesk` + `Inter`)

## Running Locally
Run any static file server from the project root:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080/index.html`.

## Future PHP & MySQL Integration Points
- `assets/js/products-data.js`: Replace `window.SND_PRODUCTS` with a `fetch('/api/products.php')` call.
- `request-quote.html` & `contact.html`: Point `action` attributes to PHP form handlers (`submit-quote.php`, `submit-contact.php`) with CSRF protection.
- `clients.html`, `portfolio.html`, and testimonials section: Load approved client logos, project photos, and testimonials dynamically from MySQL.
