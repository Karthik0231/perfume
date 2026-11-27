export interface NotePhase {
  id: 'top' | 'middle' | 'base';
  label: string;
  phaseTitle: string;
  subtitle: string;
  notes: string[];
  gradient: string;
  accent: string;
  image: string;
  fallbackImage: string;
  srcSet: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  brand: string;
  inStock: boolean;
  discountLabel: string;
  originalPrice: number;
  price: number;
  currency: string;
  weight: string;
  concentration: string;
  badges: string[];
  description: string;
  oneLineScent: string;
  whatItSmellsLike: string;
  bestFor: {
    label: string;
    image: string;
    srcSet: string;
    caption: string;
  }[];
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  image: string;
  fallbackImage: string;
  srcSet: string;
  gallery: string[];
}

export const BRAND_INFO = {
  name: 'KUNDAROMA',
  monogram: 'KR',
  logoFull: '/assets/logo-full.webp',
  logoFullFallback: '/assets/logo-full.png',
  logoMark: '/assets/logo-mark.webp',
  logoMarkFallback: '/assets/logo-mark.png',
  founder: 'Sushmitha Saligrama',
  founderStudio: '/assets/founder-real-3.webp',
  founderStudioSrcSet:
    '/assets/founder-real-3-480.webp 480w, /assets/founder-real-3-960.webp 960w, /assets/founder-real-3.webp 1278w',
  founderSareeEditorial: '/assets/founder-real-2.webp',
  founderSareeEditorialSrcSet:
    '/assets/founder-real-2-480.webp 480w, /assets/founder-real-2-960.webp 960w, /assets/founder-real-2.webp 1270w',
  founderCasualEditorial: '/assets/founder-real-1.webp',
  founderCasualEditorialSrcSet:
    '/assets/founder-real-1-480.webp 480w, /assets/founder-real-1-960.webp 960w, /assets/founder-real-1.webp 1287w',
  title: 'Kundaroma – Luxury Perfumes & Attars | Sushmitha Saligrama',
  tagline: 'Find Your Signature Scent – KUNDAROMA',
  searchPlaceholder: 'Search perfumes, brands, notes & collections',
  helpText: 'Need help? Contact Kundaroma fragrance experts.',
  chemistryLine: 'Where creativity meets chemistry. Experience the luxury of Kundaroma fragrances.',
  shopBannerTitle: 'Stay Home',
  shopBannerSub: 'shop your favorites now!',
  newsletterTitle: 'Stay updated with our newest releases!',
  newsletterSubtitle: 'Get updates about our lastest products and special offers.',
  address:
    'Door No.3-89,20,Aradhana, V4 Sujivana Layout , Perupade, Pade Alevoor, Udupi, Karnataka - 574118',
  email: 'info@kundaroma.com',
  hours: '10:00 - 18:00, Mon - Sat',
  paymentsText: 'We accept Payments from Razorpay',
  paymentsBadge: 'Secured Payment Gateways',
  copyright: '© 2026 Kundaroma. All rights reserved.',
  credit: 'Designed by SKQuantum',
  authTagline: 'Secure Login · Kundaroma Style UI',
};

export const STORY_COPY = {
  heading: 'Who We Are?',
  lead: 'We capture emotions in a bottle, transforming the soul of the coast into fragrances that linger beyond the senses.',
  paragraphs: [
    'Rooted in the moods, memories and quiet poetry of coastal life, each fragrance is an expression of a place, a feeling, a moment in time. From the serenity of ocean waves to the earthy warmth rain soaked landscapes, our scents evoke the many emotions that shape our journeys and become a part of who we are.',
    'Through thoughtfully crafted perfumes, Kundaroma brings coastal emotions to life, creating scents that are deeply felt, effortlessly worn and beautifully remembered.',
    'We are storytellers and fragrance is our art.',
  ],
};

export const ABOUT_ART_COPY = {
  heading: 'The Art of Scent',
  paragraphs: [
    'Perfume is an art form and every bottle is our canvas. We combine carefully selected ingredients with creative vision to craft fragrances that are balanced, refined and expressive. Each scent is thoughtfully composed to deliver depth, character and a signature presence.',
    'Our philosophy is rooted in the idea that every scent should evoke a feeling. We carefully blend notes that unfold over time, creating a journey rather than just a fragrance. From the first spray to the final dry down, each perfume is designed to connect with your senses and reflect your individuality.',
  ],
};

export const KADAL_PRODUCT: Product = {
  slug: 'kadal',
  name: 'Kadal',
  subtitle: 'Kadal Eau De Perfum 50ml',
  brand: 'Kundaroma',
  inStock: true,
  discountLabel: '61% OFF',
  originalPrice: 2599,
  price: 999,
  currency: 'Rs.',
  weight: '50ml',
  concentration: 'Eau De Perfum',
  badges: ['Long Lasting', 'Cruelty Free'],
  description: 'Modern unisex fragrance inspired by the freshness of the ocean.',
  oneLineScent: 'Crisp citrus & mint over soft jasmine, settling into warm marine sandalwood.',
  whatItSmellsLike:
    'Crisp grapefruit, lemon and mint open into smooth notes of melon, jasmine and ginger for a soft aquatic warmth. The base of amber, sandalwood and marine accords leaves behind a deep woody freshness that lasts beautifully on the skin.',
  bestFor: [
    {
      label: 'Everyday wear',
      image: '/assets/moment-everyday.webp',
      srcSet:
        '/assets/moment-everyday-480.webp 480w, /assets/moment-everyday-960.webp 960w, /assets/moment-everyday.webp 1408w',
      caption: 'Effortless coastal clarity from morning breeze to dusk.',
    },
    {
      label: 'Date Nights',
      image: '/assets/moment-date.webp',
      srcSet:
        '/assets/moment-date-480.webp 480w, /assets/moment-date-960.webp 960w, /assets/moment-date.webp 1408w',
      caption: 'Soft aquatic warmth settling into golden amber.',
    },
    {
      label: 'Beach Evenings',
      image: '/assets/moment-beach.webp',
      srcSet:
        '/assets/moment-beach-480.webp 480w, /assets/moment-beach-960.webp 960w, /assets/moment-beach.webp 1408w',
      caption: 'Marine accords echoing the hush of twilight waves.',
    },
    {
      label: 'Office & Casual outings',
      image: '/assets/moment-office.webp',
      srcSet:
        '/assets/moment-office-480.webp 480w, /assets/moment-office-960.webp 960w, /assets/moment-office.webp 1408w',
      caption: 'Balanced citrus-woody poise with a refined signature.',
    },
  ],
  notes: {
    top: ['Grapefruit', 'Lemon', 'Mint'],
    middle: ['Melon', 'Jasmine', 'Ginger'],
    base: ['Amber', 'Sandalwood', 'Marine Accord'],
  },
  image: '/assets/bottle-kadal.webp',
  fallbackImage: '/assets/bottle-kadal.png',
  srcSet: '/assets/bottle-kadal-480.webp 480w, /assets/bottle-kadal.webp 896w',
  gallery: ['/assets/bottle-kadal.webp', '/assets/hero-ocean-mist.webp', '/assets/story-rain-coast.webp'],
};

export const PRODUCTS: Product[] = [KADAL_PRODUCT];

export const NOTE_PHASES: NotePhase[] = [
  {
    id: 'top',
    label: '01 / Opening',
    phaseTitle: 'Top Notes',
    subtitle: 'First Spray — Fresh Citrus Spark',
    notes: ['Grapefruit', 'Lemon', 'Mint'],
    gradient:
      'radial-gradient(circle at 50% 45%, rgba(163, 196, 199, 0.24), rgba(14, 58, 71, 0.45) 45%, #050B14 85%)',
    accent: '#A3C4C7',
    image: '/assets/notes-top-cutout.webp',
    fallbackImage: '/assets/notes-top-cutout.png',
    srcSet: '/assets/notes-top-cutout-480.webp 480w, /assets/notes-top-cutout.webp 960w',
    description: 'Crisp grapefruit, lemon and mint awaken the senses like cool sea spray at dawn.',
  },
  {
    id: 'middle',
    label: '02 / Heart',
    phaseTitle: 'Middle Notes',
    subtitle: 'The Unfolding — Floral Aquatic Warmth',
    notes: ['Melon', 'Jasmine', 'Ginger'],
    gradient:
      'radial-gradient(circle at 50% 45%, rgba(14, 58, 71, 0.68), rgba(7, 34, 43, 0.85) 55%, #050B14 90%)',
    accent: '#E9DCC6',
    image: '/assets/notes-middle-cutout.webp',
    fallbackImage: '/assets/notes-middle-cutout.png',
    srcSet: '/assets/notes-middle-cutout-480.webp 480w, /assets/notes-middle-cutout.webp 960w',
    description:
      'Smooth notes of melon, jasmine and ginger create a luminous, softly spiced aquatic heart.',
  },
  {
    id: 'base',
    label: '03 / Dry Down',
    phaseTitle: 'Base Notes',
    subtitle: 'Lingering Soul — Deep Woody Freshness',
    notes: ['Amber', 'Sandalwood', 'Marine Accord'],
    gradient:
      'radial-gradient(circle at 50% 45%, rgba(217, 165, 91, 0.25), rgba(14, 58, 71, 0.35) 50%, #050B14 88%)',
    accent: '#D9A55B',
    image: '/assets/notes-base-cutout.webp',
    fallbackImage: '/assets/notes-base-cutout.png',
    srcSet: '/assets/notes-base-cutout-480.webp 480w, /assets/notes-base-cutout.webp 960w',
    description:
      'Amber, sandalwood and marine accords leave behind a deep woody freshness that lasts beautifully on the skin.',
  },
];

export interface BlogArticle {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  content: string[];
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: 'soul-of-coastal-aquatics',
    date: '13/01',
    category: 'Fragrance Journal',
    title: 'Capturing the Quiet Poetry of Coastal Waters in Kadal',
    excerpt:
      'How crisp grapefruit, jasmine, and marine accords mirror the changing tides of the Udupi coastline from morning mist to twilight.',
    image: '/assets/hero-ocean-mist.webp',
    readTime: '3 min read',
    content: [
      'Rooted in the moods, memories and quiet poetry of coastal life, Kadal was composed to translate an ocean horizon into a wearable trail.',
      'Crisp grapefruit, lemon and mint open the composition with immediate clarity before yielding to melon, jasmine and ginger at the heart.',
      'As the hours pass, amber, sandalwood and marine accords settle softly on warm skin, creating a deep woody freshness designed for everyday wear and beach evenings alike.',
    ],
  },
  {
    slug: 'layering-eau-de-perfum-notes',
    date: '13/04',
    category: 'Scent Rituals',
    title: 'From First Spray to Final Dry Down: Understanding Scent Notes',
    excerpt:
      'Every Kundaroma blend unfolds in three distinct movements—opening spark, luminous heart, and lingering woody base.',
    image: '/assets/notes-top.jpg',
    readTime: '4 min read',
    content: [
      'Our philosophy is rooted in the idea that every scent should evoke a feeling rather than remain static.',
      'Top notes like grapefruit, lemon and mint greet the air within moments of application. Within twenty minutes, heart notes of melon, jasmine and ginger step forward.',
      'Finally, base notes of amber, sandalwood and marine accord anchor the Eau De Perfum concentration for long-lasting presence.',
    ],
  },
  {
    slug: 'rain-soaked-landscapes-udupi',
    date: '12/01',
    category: 'Coastal Inspiration',
    title: 'Monsoon Skies & Earthy Warmth: Coastal Stories Behind the Art',
    excerpt:
      'Exploring how rain-soaked landscapes and serene ocean waves inspire fragrances that become part of who we are.',
    image: '/assets/story-rain-coast.webp',
    readTime: '3 min read',
    content: [
      'Where creativity meets chemistry, Kundaroma draws directly from the coastal landscapes of Karnataka.',
      'The contrast between brisk sea air and warm, rain-drenched earth informs our balance between sparkling citrus openings and grounding sandalwood bases.',
    ],
  },
  {
    slug: 'how-to-make-fragrance-last',
    date: '16/01',
    category: 'Care & Tips',
    title: 'Pulse Points & Humidity: Wearing Eau De Perfum in Coastal Climates',
    excerpt:
      'Simple habits—hydrating skin, avoiding friction on wrists, and misting cool pulse points—for balanced projection.',
    image: '/assets/moment-everyday.webp',
    readTime: '3 min read',
    content: [
      'In warm coastal air, Eau De Perfum blooms rapidly. Applying lightly to hydrated pulse points preserves the delicate citrus and mint opening.',
      'Allow Kadal to dry naturally without rubbing your wrists so the jasmine heart and amber-sandalwood dry down unfold cleanly.',
    ],
  },
  {
    slug: 'cruelty-free-luxury-craft',
    date: '15/01',
    category: 'Philosophy',
    title: 'Cruelty-Free Craftsmanship & Modern Unisex Perfumery',
    excerpt:
      'Why modern coastal scents transcend traditional labels to reflect individuality across office outings and date nights.',
    image: '/assets/moment-date.webp',
    readTime: '2 min read',
    content: [
      'Each Kundaroma fragrance is thoughtfully composed to reflect individuality without rigid boundaries.',
      'Kadal balances brisk aquatic energy with smooth sandalwood and amber warmth—crafted cruelty-free for every occasion.',
    ],
  },
];

export const TERMS_SECTIONS = [
  {
    num: '01',
    title: 'Acceptance of Terms',
    body: "By accessing and using Kundaroma's website and services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.",
  },
  {
    num: '02',
    title: 'Use of Service',
    body: "You may use our platform for lawful purposes only. You are prohibited from using the site to engage in any fraudulent activity or any conduct that restricts or inhibits anyone else's use of the site.",
  },
  {
    num: '03',
    title: 'Orders & Payments',
    body: 'All orders are subject to availability. Prices are listed in INR and may change without prior notice. We accept various payment methods including UPI, Credit/Debit Cards, and Net Banking via secured payment gateways like Razorpay.',
  },
  {
    num: '04',
    title: 'Shipping & Delivery',
    body: 'We strive to deliver your products as quickly as possible. Estimated delivery dates are approximate. Kundaroma is not responsible for delays caused by third-party logistics partners or unforeseen circumstances.',
  },
  {
    num: '05',
    title: 'Returns & Refunds',
    body: 'Returns are accepted within 7 days of delivery for eligible products in their original condition. Refunds will be processed within 5–7 business days to the original payment method after the product passes quality check.',
  },
  {
    num: '06',
    title: 'Cancellation Policy',
    body: 'Orders cannot be cancelled once they have been shipped.',
  },
  {
    num: '07',
    title: 'Return Policy',
    body: 'Returns for damaged products will only be accepted if a complete unboxing video, recorded from start to finish without any cuts is provided as proof of damage.',
  },
  {
    num: '08',
    title: 'Privacy Policy',
    body: 'Your personal data is protected in accordance with our Privacy Policy. We use your information only to process orders and improve our services. We do not sell your data to third parties.',
  },
  {
    num: '09',
    title: 'Governing Law',
    body: 'These terms are governed by the laws of India. Any disputes arising from the use of this website shall be subject to the exclusive jurisdiction of the courts in Udupi, Karnataka.',
  },
  {
    num: '10',
    title: 'Contact Information',
    body: 'For any queries regarding these terms, please reach out to us at info@kundaroma.com.',
  },
];

export const PRIVACY_SECTIONS = [
  {
    num: '01',
    title: 'Information We Collect',
    body: 'We collect personal information that you provide to us directly, such as your name, email address, phone number, and delivery address when you make a purchase or create an account. We also collect payment information through our secure payment processor, Razorpay.',
  },
  {
    num: '02',
    title: 'How We Use Your Information',
    body: 'Your information is used to process your orders, communicate with you about your purchases, and provide customer support. We may also use your data to improve our website experience and send you marketing communications if you have opted in.',
  },
  {
    num: '03',
    title: 'Data Security',
    body: 'We implement a variety of security measures to maintain the safety of your personal information. Your sensitive data (like credit card information) is encrypted and transmitted via Secure Socket Layer (SSL) technology and processed by our payment gateway provider.',
  },
  {
    num: '04',
    title: 'Cookies',
    body: 'Our website uses cookies to enhance your browsing experience, remember your cart items, and understand how you interact with our site. You can choose to disable cookies through your browser settings, but some features of the site may not function properly.',
  },
  {
    num: '05',
    title: 'Third-Party Disclosure',
    body: 'We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except for trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.',
  },
  {
    num: '06',
    title: 'Your Rights',
    body: 'You have the right to access, correct, or delete your personal information stored on our platform. You can update your profile details through your account dashboard or contact us directly for assistance.',
  },
  {
    num: '07',
    title: 'Policy Updates',
    body: 'We may update our Privacy Policy from time to time. Any changes will be posted on this page, and the "Last Updated" date will be revised accordingly.',
  },
  {
    num: '08',
    title: 'Contact Us',
    body: 'If you have any questions regarding this Privacy Policy, you may contact us using the information provided on our Contact Us page or email us at info@kundaroma.com.',
  },
];
