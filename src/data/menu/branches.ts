import { Branch } from './types';

export const branches: Branch[] = [
  {
    slug: 'nagpur',
    name: 'Tales & Spirits, Nagpur',
    city: 'Nagpur',
    tagline: 'Where every sip tells a story',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781875590/ijknyvkpbxs8cafyjtge.png',
    description: 'Experience the warmth of central India with our curated menu — from handcrafted coffees to artisan bites, designed for the soul of Nagpur.',
  },
  {
    slug: 'nashik',
    name: 'Tales & Spirits, Nashik',
    city: 'Nashik',
    tagline: 'The wine city\'s favourite brew',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021120/jwmjdweqbltoqgwzyn8b.jpg',
    description: 'Bringing the Tales & Spirits experience to the city of vineyards — a curated blend of signature drinks, artisan food, and unforgettable vibes.',
  },
  {
    slug: 'pune-sb-road',
    name: 'Tales & Spirits – All Day Bistro, SB Road',
    city: 'Pune',
    tagline: 'A café with character on SB Road',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png',
    description: 'Nestled in the iconic SB Road neighbourhood — serving signature beverages and handcrafted dishes that define Pune\'s evolving café culture.',
  },
  {
    slug: 'pune-balewadi',
    name: 'Tales & Spirits – Hunters Bistro, Balewadi',
    city: 'Pune',
    tagline: 'Bistro culture on Balewadi High Street',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771568988/bpiv1hvz5zpbg2h4qrxm.png',
    description: 'Balewadi\'s favourite bistro lounge — a space where premium brews meet global comfort food, crafted for Pune\'s most discerning palates.',
  },
  {
    slug: 'pune-viman-nagar',
    name: 'Tales & Spirits – Viman Nagar',
    city: 'Pune',
    tagline: 'Modern lounge vibes in Viman Nagar',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1777357210/ihnaslr0ai1gdkvecf4z.png',
    description: 'A vibrant social hub in Viman Nagar — featuring innovative mocktails, specialty coffees, and wood-fired gastronomy.',
  },
  {
    slug: 'kolhapur',
    name: 'Tales & Spirits, Kolhapur',
    city: 'Kolhapur',
    tagline: 'Authentic flavours & specialty sips in Kolhapur',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1773427827/fqtd7w6txcqwhfmwyxwx.png',
    description: 'Bringing luxury café hospitality to Kolhapur — a celebration of rich flavours, artisan coffees, and elegant ambience.',
  },
  {
    slug: 'pune-magarpatta',
    name: 'Tales & Spirits, Magarpatta',
    city: 'Pune',
    tagline: 'Your Magarpatta escape',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770020276/g8j2pvesgtc0zszdbrh9.webp',
    description: 'A modern oasis in Magarpatta — blending premium café culture with a vibrant lounge atmosphere, perfect for work, play, and everything between.',
  },
];

export function getBranchBySlug(slug: string): Branch | undefined {
  // Alias support for legacy slug fallback
  const targetSlug = slug === 'pune-baner' ? 'pune-balewadi' : slug;
  return branches.find((b) => b.slug === targetSlug);
}
