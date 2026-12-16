// ─────────────────────────────────────────────────────────────
// TBI site settings — edit this file to change contact details,
// pricing and where forms are sent. Everything else reads from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'The Blacklist',
  short: 'TBI',
  legalName: 'The Black List Inc.',
  tagline: 'Perception management for brands, powered by talent and production.',
  domain: 'inctheblacklist.com',
  poweredBy: 'AMD',
};

// Builds a URL for a file in /public that works on every page and in both build modes.
// In hash-router (preview) mode, bare relative paths (no './' prefix) resolve
// correctly in artifact sandboxes where './' can mis-resolve.
const base = import.meta.env.BASE_URL;
export const asset = (p) => {
  if (base === './' || base === '') return p;
  return `${base}${p}`;
};

// Contact details from the TBI credentials deck (Dec 2026).
export const contact = {
  address: 'Plot 96-B, Sector 6F, Mehran Town, Korangi, Karachi',
  phone: '0300 2321249',
  phoneIntl: '+923002321249',
  whatsapp: '923002321249',
  email: 'hammad@inctheblacklist.com',
  instagram: 'inctheblacklist',
  briefsContact: 'Muhammad Bawany, Business Development Head',
};

// The policy pages reference several mailboxes. Until TBI confirms
// dedicated addresses, they all fall back to the main contact email.
// Replace any of these when the mailbox exists (e.g. privacy@inctheblacklist.com).
export const policyContacts = {
  officialEmail: contact.email,
  privacyEmail: contact.email,
  billingEmail: contact.email,
  complaintsEmail: contact.email,
  supportEmail: contact.email,
  safetyContact: `${contact.email} / ${contact.phone}`,
  fraudContact: `${contact.email} / WhatsApp ${contact.phone}`,
  contactPage: `${site.domain}/contact`,
  address: contact.address,
  agreementDate: 'August 2026',
};

// Creator Network subscription pricing (from the Founding Creator Offer Terms).
export const pricing = {
  currency: 'PKR',
  founding: 900,
  standard: 1500,
  foundingSpots: 30,
  lockMonths: 12,
  // Set to a number to show "X of 30 places left" on the site. Leave null to hide.
  foundingSpotsLeft: null,
};

// Where forms go. Leave a value empty and the form shows a confirmation
// without sending (useful for previews). Each endpoint receives a POST
// with multipart/form-data — e.g. a WordPress REST route, Formspree,
// Zoho Forms webhook or an n8n webhook.
export const endpoints = {
  application: import.meta.env.VITE_APPLY_ENDPOINT || '',
  brief: import.meta.env.VITE_BRIEF_ENDPOINT || '',
  contact: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  enquiry: import.meta.env.VITE_ENQUIRY_ENDPOINT || '',
};

// Talent profiles shipped with the site are samples to show the layout.
// Replace src/data/talent.js with approved creators and set this to false.
export const showSampleNotice = true;
