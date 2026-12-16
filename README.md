# TBI website (React)

The new website for **The Blacklist (TBI)**: perception management for brands, powered by talent and production, plus the TBI Creator Network.

Built with React 18 and Vite. There is no CSS framework and no router library, so there is very little to maintain.

## Run it

```bash
npm install
npm run dev            # local development at http://localhost:5173
npm run build          # production build in dist/ (clean URLs)
npm run build:preview  # hash-URL build in dist-preview/ (for static previews)
```

## Pages

| URL | Page |
|---|---|
| `/` | Home: hero, briefs we take, process, case study, talent, CTAs |
| `/work` | Case studies (Maxim Organics, Culligan, Dance of the Dragons 4) |
| `/talent`, `/talent/<slug>` | Talent directory with filters, and profiles with an enquiry form |
| `/production` | DVC and video process, audio and song production |
| `/brands` | For brands: services, process, FAQ, **campaign brief form** |
| `/creators` | For creators: Founding Creator offer, how it works, commitments, FAQ |
| `/apply` | Four-step creator application (age check, guardian route for under-18s, uploads, agreements) |
| `/about` | Vision, mission, talent tiers, team |
| `/contact` | Contact details and form |
| `/policies` and `/<policy-slug>` | All 14 policy pages from the legal pack |

Old WordPress URLs still work: `/apply-now`, `/about-us`, `/talents`, `/men`, `/women`, `/how-tbi-works-for-creators`, `/creator-faq`, `/how-tbi-works-for-brands`, `/submit-a-campaign-brief`, `/anti-fraud-notice-2`, and all the existing policy URLs.

## What to edit

- **`src/config.js`** holds the contact details, the policy mailboxes, pricing (PKR 900 and 1,500), the Founding Creator places left, and the form endpoints.
- **`src/data/talent.js`** holds the talent profiles. **The 9 profiles are samples.** Replace them with approved creators, add photos under `public/img/talent/`, then set `showSampleNotice = false` in `config.js`.
- **`src/data/content.js`** holds the services, process, case studies, team, FAQs and form options.
- **`src/data/policies.json`** holds the policy pages, generated from *TBI Website Legal and Creator Pages Pack* and *TBI Creator Subscription Agreement*. Placeholders such as `{{privacyEmail}}` are filled from `config.js`.

## Connecting the forms

The four forms (creator application, campaign brief, contact, talent enquiry) send `multipart/form-data` POSTs to the URLs in `.env`:

```
VITE_APPLY_ENDPOINT=https://...
VITE_BRIEF_ENDPOINT=https://...
VITE_CONTACT_ENDPOINT=https://...
VITE_ENQUIRY_ENDPOINT=https://...
```

Any of these will work: an n8n or Zapier webhook, a Zoho Forms webhook, Formspree, or a small endpoint on the server. Application uploads arrive as `portfolio[]` files. If no endpoint is set, a form shows its confirmation screen without sending anything, which is useful for previews but **must be set before launch**.

## Deploying

`npm run build` outputs static files in `dist/`. The host must send every unknown path to `index.html`:

- **Netlify:** add `public/_redirects` containing `/*  /index.html  200` (already included).
- **Vercel:** `vercel.json` is included.
- **Apache / cPanel:** `public/.htaccess` is included.
- **Nginx:** `try_files $uri /index.html;`

## Still to do before launch

1. Connect the four form endpoints above.
2. Set up a payment link or invoice process for subscriptions (PKR 900 / 1,500). Approved creators are told they will receive an official payment link.
3. Replace the sample talent with approved creators and their photos.
4. Confirm the policy mailboxes in `config.js`. All of them currently use bawany@inctheblacklist.com.
5. Add verified results to the case studies, and Culligan's deliverables, when they are signed off.
6. Have the policies reviewed by Pakistan-qualified counsel, as the legal pack recommends.
7. Optional, for SEO: pre-render pages (e.g. `vite-plugin-prerender`) or move to Next.js if organic search matters.
