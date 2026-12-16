// One hero per page. Each has its own editorial composition.
//
// `layout`  — determines the JSX structure and CSS treatment.
//             split       → full-bleed banner with copy on the left (Home)
//             full-bleed  → photo fills the hero, text overlaid at bottom (About)
//             asymmetric  → offset photo right, text left (Brands)
//             portrait    → full-bleed banner with copy on the left (Talent)
//             centered    → full-bleed photo, centered text (Creators)
//             letterbox   → cinematic short hero, viewfinder accents (Production)
//             type-first  → headline leads over a subtle event photo (Work)
//             minimal     → short and clean, contained photo accent (Contact)
//
// `ready`   — set to true once the photo file exists. When false, the <img>
//             is not rendered at all, so there are no 404 console errors.
//
// Most page photography lives in public/img/heroes/.

export const heroes = {
  home: {
    layout: `split`,
    ready: true,
    title: `Influence, with purpose.`,
    lede: `Connecting exceptional talent with ambitious brands to create influence that matters.`,
    ctas: [
      { label: 'Explore our services', to: 'brands' },
      { label: 'Discover talent', to: 'talent' },
    ],
    image: `img/heroes/home.jpg`,
    imageAlt: `Fashion model in a red top and colorful sunglasses against a teal sky`,
    pos: `50% 10%`,
    mpos: `50% 44%`,
  },
  about: {
    layout: `full-bleed`,
    ready: true,
    title: `The people behind the purpose.`,
    lede: `TBI is a full-service creative and talent management agency in Karachi. We bring influencers, models, celebrities and in-house production together so brands move from strategy to finished content with one accountable team.`,
    ctas: [
      { label: 'Meet the team', anchor: 'team', to: 'about' },
      { label: 'Start a campaign', to: 'brands', anchor: 'brief' },
    ],
    image: `img/heroes/about.jpg`,
    imageAlt: `A creative team reviewing ideas around a table`,
    pos: `50% 40%`,
    mpos: `40% 40%`,
  },
  brands: {
    layout: `asymmetric`,
    ready: true,
    title: `Make your brand matter.`,
    lede: `From micro-influencer activations to celebrity endorsements and digital video commercials — TBI manages talent sourcing, campaign execution and content creation with transparent terms and full usage-rights agreements.`,
    ctas: [
      { label: 'Send a campaign brief', to: 'brands', anchor: 'brief' },
      { label: 'Book a consultation', to: 'contact' },
    ],
    image: `img/heroes/brands.jpg`,
    imageAlt: `Audience gathered at a live event under stage lighting`,
    pos: `50% 50%`,
    mpos: `50% 50%`,
  },
  talent: {
    layout: `portrait`,
    ready: true,
    title: `Meet the faces of what’s next.`,
    lede: `Browse vetted talent across Pakistan — influencers, models, content creators, musicians, athletes and actors. Every profile is reviewed for authenticity, quality and brand-readiness before it goes live.`,
    ctas: [
      { label: 'Browse the roster', anchor: 'roster', to: 'talent' },
      { label: 'Get represented', to: 'apply' },
    ],
    images: [
      { image: `img/talent/pakistani-female.jpg`, alt: `Pakistani woman in a burnt-orange outfit` },
      { image: `img/talent/pakistani-male.jpg`, alt: `Pakistani man in a black kurta under warm lantern light` },
    ],
    pos: `50% 42%`,
    mpos: `50% 38%`,
  },
  creators: {
    layout: `centered`,
    ready: true,
    title: `Culture starts with creators.`,
    lede: `The TBI Creator Network connects approved influencers and content creators with brands, agencies and businesses looking for authentic partnerships. You keep your content, your independence and your say on every campaign.`,
    ctas: [
      { label: 'Apply to join', to: 'apply' },
      { label: 'Read the FAQ', to: 'creators', anchor: 'faq' },
    ],
    image: `img/creators/content.jpg`,
    imageAlt: `A creator working on a laptop in a bright indoor space`,
    pos: `50% 35%`,
    mpos: `45% 35%`,
  },
  production: {
    layout: `letterbox`,
    ready: true,
    title: `From first frame to final cut.`,
    lede: `Digital video commercials, social content, brand films and audio production. TBI's in-house crew handles concept, pre-production, shoot and post so the talent and content are planned together.`,
    ctas: [
      { label: 'Start production', to: 'brands', anchor: 'brief' },
      { label: 'See our work', to: 'work' },
    ],
    image: `img/heroes/production.jpg`,
    imageAlt: `A film clapperboard on a production set`,
    pos: `50% 50%`,
    mpos: `60% 50%`,
  },
  work: {
    layout: `type-first`,
    ready: true,
    title: `Campaigns that move culture.`,
    lede: `Influencer marketing campaigns, branded content, event activations and video production for brands that care how they are perceived.`,
    ctas: [
      { label: 'Create media impact', to: 'brands', anchor: 'brief' },
    ],
    image: `img/work/redcarpet.jpg`,
    imageAlt: `Audience gathered at a live music event`,
    pos: `50% 40%`,
    mpos: `50% 40%`,
  },
  contact: {
    layout: `minimal`,
    ready: true,
    title: `Let’s make something matter.`,
    lede: `Brands, agencies, creators and press — reach the TBI team for campaign briefs, talent enquiries, partnerships and collaborations.`,
    ctas: [
      { label: 'Send a message', anchor: 'form', to: 'contact' },
      { label: 'Share a campaign brief', to: 'brands', anchor: 'brief' },
    ],
    image: `img/heroes/contact.jpg`,
    imageAlt: `A light-filled office corridor outside meeting rooms`,
    pos: `50% 50%`,
    mpos: `50% 50%`,
  },
};
