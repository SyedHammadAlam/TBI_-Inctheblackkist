// SAMPLE PROFILES — invented to show the layout. Replace with approved TBI creators
// (and set showSampleNotice to false in src/config.js). Add `photo: 'img/talent/<file>.jpg'`
// to a profile to show a real photo; without one, a monogram tile is drawn.

export const talent = [
  {
    slug: 'areeba-noor', name: 'Areeba Noor', category: 'Influencer', city: 'Karachi', gender: 'Female',
    niches: ['Beauty', 'Lifestyle'], languages: ['Urdu', 'English'], founding: true,
    platforms: [{ name: 'Instagram', handle: 'areeba.noor', followers: 84000 }, { name: 'TikTok', handle: 'areebanoor', followers: 120000 }],
    bio: 'Everyday beauty and honest product reviews for women in their twenties. Known for get-ready-with-me reels and clean, well-lit content.',
  },
  {
    slug: 'hamza-rauf', name: 'Hamza Rauf', category: 'Model', city: 'Lahore', gender: 'Male',
    niches: ['Fashion', 'Menswear'], languages: ['Urdu', 'English', 'Punjabi'],
    platforms: [{ name: 'Instagram', handle: 'hamzarauf', followers: 23000 }],
    bio: 'Editorial and commercial model with campaign work for menswear and eastern-wear labels. Comfortable on set and on the runway.',
    stats: { Height: '6′2″', Hair: 'Black', Eyes: 'Brown' },
  },
  {
    slug: 'sana-mirza', name: 'Sana Mirza', category: 'Content creator', city: 'Karachi', gender: 'Female',
    niches: ['Food', 'Family'], languages: ['Urdu'], founding: true,
    platforms: [{ name: 'Instagram', handle: 'sanakitchen', followers: 46000 }, { name: 'YouTube', handle: 'SanaMirzaKitchen', followers: 31000 }],
    bio: 'Home cooking for busy families: quick recipes, grocery hauls and kitchen staples that mothers actually buy.',
  },
  {
    slug: 'zain-ali-khan', name: 'Zain Ali Khan', category: 'Musician / DJ', city: 'Islamabad', gender: 'Male',
    niches: ['Music', 'Events'], languages: ['Urdu', 'English'],
    platforms: [{ name: 'Instagram', handle: 'djzainak', followers: 18000 }, { name: 'YouTube', handle: 'ZainAliKhan', followers: 9000 }],
    bio: 'DJ and producer playing weddings, brand launches and club nights across Islamabad and Lahore.',
  },
  {
    slug: 'maham-tariq', name: 'Maham Tariq', category: 'Model', city: 'Karachi', gender: 'Female',
    niches: ['Bridal', 'Beauty'], languages: ['Urdu', 'English'], founding: true,
    platforms: [{ name: 'Instagram', handle: 'mahamtariq', followers: 37000 }],
    bio: 'Bridal and beauty model with a strong portfolio of studio campaigns and lookbooks.',
    stats: { Height: '5′8″', Hair: 'Brown', Eyes: 'Brown' },
  },
  {
    slug: 'bilal-sheikh', name: 'Bilal Sheikh', category: 'Athlete', city: 'Karachi', gender: 'Male',
    niches: ['Football', 'Fitness'], languages: ['Urdu', 'English'],
    platforms: [{ name: 'Instagram', handle: 'bilalsheikh10', followers: 12000 }, { name: 'TikTok', handle: 'bilal10', followers: 41000 }],
    bio: 'Futsal and football player sharing training drills and match-day content with a young, sports-first audience.',
  },
  {
    slug: 'nida-farooq', name: 'Nida Farooq', category: 'Influencer', city: 'Lahore', gender: 'Female',
    niches: ['Parenting', 'Home'], languages: ['Urdu'],
    platforms: [{ name: 'Instagram', handle: 'nidafarooq.home', followers: 152000 }, { name: 'Facebook', handle: 'NidaFarooqHome', followers: 210000 }],
    bio: 'Mother of three writing about home, health and family budgets. Trusted by a large audience of young mothers.',
  },
  {
    slug: 'omer-jafri', name: 'Omer Jafri', category: 'Actor', city: 'Karachi', gender: 'Male',
    niches: ['Comedy', 'Drama'], languages: ['Urdu', 'English'],
    platforms: [{ name: 'Instagram', handle: 'omerjafri', followers: 65000 }, { name: 'TikTok', handle: 'omerjafri', followers: 98000 }],
    bio: 'Stage and screen actor making short comedy sketches. Works well on scripted DVCs and character-led campaigns.',
  },
  {
    slug: 'hira-qureshi', name: 'Hira Qureshi', category: 'Photographer', city: 'Islamabad', gender: 'Female',
    niches: ['Fashion', 'Product'], languages: ['English', 'Urdu'], founding: true,
    platforms: [{ name: 'Instagram', handle: 'hiraq.studio', followers: 14000 }],
    bio: 'Fashion and product photographer shooting lookbooks, e-commerce catalogues and campaign stills.',
  },
];

export const fmtFollowers = (n) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(n % 1e6 ? 1 : 0)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n);

export const totalReach = (t) => t.platforms.reduce((s, p) => s + p.followers, 0);
