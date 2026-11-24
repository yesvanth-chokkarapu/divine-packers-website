# Divine Packers website

A responsive React + Vite marketing website for Divine Packers, Hastinapuram, Hyderabad.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

The production website will be generated in the `dist` folder. Deploy that folder to a static hosting provider that permits commercial client websites, after checking its current plan terms.

## Before publishing

- Replace the temporary text brand mark in `src/App.jsx` with the client's supplied logo.
- Confirm the business phone number and WhatsApp number. The WhatsApp link currently uses India country code +91 and the supplied number.
- Confirm the exact business address and service coverage. The current map link is a general LB Nagar search, not a verified street address.
- Add only genuine company photos, customer reviews, experience figures, insurance claims and certifications. No unverified claims are included in this starter.
- If you need enquiry submissions to be stored or emailed automatically, connect a form backend/service. The current form opens WhatsApp with a pre-filled message; the customer must press Send in WhatsApp.
- Add a privacy notice if you collect personal information.
- Update SEO title, description, canonical URL, sitemap and structured data after the final domain is chosen.

## Main customisation points

- Business phone: `PHONE` in `src/App.jsx`
- WhatsApp number: `WHATSAPP` in `src/App.jsx`
- Services: `services` array in `src/App.jsx`
- Theme colours: CSS variables at the top of `src/styles.css`
- SEO title and description: `index.html`
