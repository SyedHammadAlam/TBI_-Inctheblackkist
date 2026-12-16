import { asset } from '../config.js';

// Site copy drawn from the TBI credentials deck and the Website Legal & Creator Pages Pack.
// Keyword-enriched with competitive terms from Citrus Talent, Shark Talent, WALEE and Collabstr.

export const services = [
  { name: 'Influencer marketing campaigns', text: 'Nano, micro and macro influencer activations matched to your target audience — briefed, managed and reported end to end by one accountable team.' },
  { name: 'Model bookings & talent management', text: 'Professional models for shoots, brand campaigns, runway shows and events, cast for the visual identity your brand needs.' },
  { name: 'Celebrity endorsements & brand ambassadors', text: 'Recognisable faces that bring credibility and cultural relevance to a product launch or a long-term brand ambassador programme.' },
  { name: 'Digital video commercials & content production', text: 'DVCs, branded content and social video — concept through pre-production, shoot and post-production by our in-house creative team.' },
  { name: 'Audio production & brand sound', text: 'Brand jingles, original songs, podcast audio and campaign soundtracks produced in-house for content and advertising.' },
];

export const tiers = [
  { name: 'Influencers & content creators', text: 'Authentic reach and community engagement with vetted creators across Instagram, TikTok and YouTube.' },
  { name: 'Models', text: 'Visual identity and professional craft for fashion, lifestyle and commercial campaigns.' },
  { name: 'Celebrities & public figures', text: 'Authority, media coverage and cultural weight for high-profile brand partnerships.' },
];

// "From perception to reporting" — deck slide 4, expanded with the pack's brand journey.
export const process = [
  { name: 'Perception & strategy', text: 'We begin with how you want your brand perceived: the product positioning, target audience, market landscape and the commercial outcome you need.' },
  { name: 'Audience & platform mapping', text: 'We define who must see the work, map the right social media platforms and identify which influencer categories and content formats reach them best.' },
  { name: 'Talent sourcing & shortlisting', text: 'You receive a curated shortlist of approved influencers, models or celebrities — vetted for authenticity, engagement rate and brand fit. Final selection is always yours.' },
  { name: 'Content creation & production', text: 'Talent and our in-house production crew create on-brief content — reels, stories, DVCs and campaign assets — to agreed deliverables and revision limits.' },
  { name: 'Approvals & usage rights', text: 'Nothing goes live without your sign-off. Paid media usage, whitelisting and exclusivity follow the signed rights schedule.' },
  { name: 'Campaign reporting & analytics', text: 'We coordinate publishing, invoicing and performance reporting — reach, impressions, engagement and conversions — and keep a record of every campaign.' },
];

export const videoSteps = ['Concept & scripting', 'Pre-production', 'Shoot', 'Post-production & delivery'];

export const clients = [
  { name: 'Maxim Organics', logo: asset('img/client-maxim-organics.jpg') },
  { name: 'Culligan', logo: asset('img/client-culligan.jpg') },
  { name: 'Samsung', logo: asset('img/client-samsung.svg') },
  { name: 'Bisconni', logo: asset('img/client-bisconni.png') },
  { name: 'Karumbles by Maham' },
];

// Case studies: only facts confirmed in the deck. Results are not yet verified, so none are shown.
export const work = [
  {
    slug: 'maxim-organics',
    client: 'Maxim Organics',
    logo: asset('img/client-maxim-organics.jpg'),
    type: 'Influencer marketing campaign · Video production',
    brief: 'Build brand awareness among millennials, housewives and mothers through authentic influencer content.',
    role: 'End-to-end influencer campaign management and in-house digital video production.',
    delivered: 'One produced reel and 15 stories over one month from 12 nano and micro influencers, all approved by the brand before publishing.',
    figures: [
      { n: '12', l: 'nano & micro influencers' },
      { n: '15', l: 'stories in one month' },
      { n: '1', l: 'produced brand reel' },
    ],
  },
  {
    slug: 'culligan',
    client: 'Culligan',
    logo: asset('img/client-culligan.jpg'),
    type: 'Influencer marketing campaign · Content production',
    brief: 'Build brand awareness among families through relatable social media content.',
    role: 'Influencer campaign management and branded video production.',
  },
  {
    slug: 'dance-of-the-dragons-4',
    client: 'Dance of the Dragons 4',
    type: 'Brand activation & event',
    brief: "Karachi's Elite Futsal Championship — a live event hosted and produced by TBI.",
    role: 'Event hosting, content coverage and community engagement.',
    delivered: 'Match days where young players and audiences engaged with the TBI community.',
  },
];

export const team = [
  { name: 'Fatir Siddique', role: 'Founder & CEO', photo: asset('img/team-fatir-siddique.jpg') },
  { name: 'Muhammad Bawany', role: 'Business Development Head — talent acquisition & brand partnerships', photo: asset('img/team-muhammad-bawany.jpg') },
  { name: 'Hammad Alam', role: 'Operations Head — talent management & campaign coordination', photo: asset('img/team-hammad-alam.jpg') },
  { name: 'Saad Khatri', role: 'Head of Video Production', photo: asset('img/team-saad-khatri.jpg') },
  { name: 'Sufiyan', role: 'Head of Audio Production', photo: asset('img/team-sufiyan.jpg') },
];

export const spotifyUrl = 'https://open.spotify.com/artist/3n7e7IxCOMB6gHd49vnlH1';

// How TBI works for creators (pack section 10, condensed).
export const creatorSteps = [
  { name: 'Apply to join', text: 'Submit your details, social media profiles, content category, audience demographics and portfolio through the official creator application form.' },
  { name: 'Review & vetting', text: 'We verify authenticity, engagement quality, content professionalism and category fit. Approval is selective, not automatic.' },
  { name: 'Subscribe & activate', text: 'Approved creators choose a membership plan and accept the Creator Subscription Terms and privacy notice.' },
  { name: 'Profile goes live', text: 'We publish your creator profile with portfolio, content category and contact routed through TBI for brand discovery.' },
  { name: 'Get discovered by brands', text: 'When brands and agencies request talent, we search the creator network and invite matching creators to relevant paid collaborations.' },
  { name: 'Review each campaign brief', text: 'Before you accept, you see the full brief — deliverables, fee, TBI commission, deadlines, usage rights and content approval process.' },
  { name: 'Create content & get paid', text: 'Deliver content to the agreed brief and timeline. Payment follows the signed Campaign Confirmation — transparent terms, no hidden deductions.' },
];

export const membershipIncludes = [
  'A professional creator profile and curated portfolio listing',
  'Category placement and visibility to brands, agencies and businesses',
  'Your social media links displayed on your profile',
  'Consideration for relevant brand collaborations and campaign alerts',
  'Onboarding support, profile maintenance and platform assistance',
];

export const creatorPromises = [
  { name: 'You own your content', text: 'TBI receives only a limited licence to display and pitch your approved profile. Brand content usage is negotiated campaign by campaign with transparent terms.' },
  { name: 'Non-exclusive representation', text: 'Work with any brand, agency or platform. Only opportunities TBI introduced are protected against deliberate bypass.' },
  { name: 'Full transparency', text: 'Commission, fees and usage rights are disclosed before you accept any campaign. No hidden deductions, ever.' },
  { name: 'Creator safety', text: 'Refuse unsafe or sensitive work. Nobody may use your likeness for AI-generated content or deepfakes without your written consent.' },
];

export const creatorFaq = [
  { q: 'Is joining the creator network automatic?', a: 'No. Every application is reviewed for authenticity, content quality, completeness, professionalism and category fit before approval.' },
  { q: 'What does the creator subscription include?', a: 'A professionally curated profile, portfolio listing, social media links, category placement, brand visibility, profile maintenance, campaign consideration and platform support.' },
  { q: 'Will I definitely get paid brand collaborations?', a: 'No. TBI creates and facilitates collaboration opportunities, but brands make final talent selections and no specific income or campaign volume is guaranteed.' },
  { q: 'Can I work with brands directly?', a: 'Yes. TBI is non-exclusive. Only TBI-introduced brand collaborations are protected against deliberate bypass.' },
  { q: 'Does TBI charge commission on campaigns?', a: 'A campaign or management fee may apply and will be fully disclosed before you accept any opportunity.' },
  { q: 'Who owns the content I create?', a: 'You do. TBI receives a limited licence to display and pitch your approved profile material. Brand usage rights are negotiated campaign by campaign.' },
  { q: 'Can a brand run my Reel as a paid ad?', a: 'Only if paid-media or whitelisting rights are expressly included in the signed Campaign Confirmation.' },
  { q: 'Can I cancel my subscription?', a: 'Yes. Cancellation stops future renewal. Current-period fees are usually non-refundable after profile activation.' },
  { q: 'How do I update my creator profile?', a: 'Send updated information to TBI support. Major changes may require verification.' },
  { q: 'What if I feel unsafe or receive a suspicious message?', a: 'Do not proceed. Contact TBI through official channels immediately and report the concern.' },
];

export const brandFaq = [
  { q: 'Who selects the talent for our campaign?', a: 'You do. We shortlist vetted creators based on niche, audience demographics, content quality, engagement rate, availability and brand fit — the final selection stays with the brand.' },
  { q: 'What agreements do we sign?', a: 'Every campaign gets a written Campaign Confirmation covering fees, commission structure, deliverables, deadlines, approval process, payment terms and content usage rights.' },
  { q: 'Can we run creator content as paid social ads?', a: 'Paid social, influencer whitelisting, website, print and other usage types are listed in the rights schedule and priced before work begins.' },
  { q: 'Is payment tied to sales performance?', a: 'No, unless the agreement is expressly performance-based. Approved deliverables are payable as agreed in the Campaign Confirmation.' },
];

export const categories = ['Influencer', 'Model', 'Celebrity', 'Content creator', 'Musician / DJ', 'Athlete', 'Actor', 'Photographer'];

export const platforms = ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Snapchat', 'X'];

export const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Hyderabad', 'Peshawar', 'Quetta', 'Other'];
