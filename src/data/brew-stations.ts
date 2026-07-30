export interface BrewStation {
  id: number;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  mapUrl: string;
  description: string;
  reverse?: boolean;
}

export const brewStations: BrewStation[] = [
  {
    id: 1,
    name: 'Tales & Spirits, Nagpur',
    city: 'Nagpur',
    address: 'F.NO. G-2, Himalaya Meridian P.NO. 05, Shivaji Nagar Main Road, Nagpur, Maharashtra - 440010',
    phone: '+91 92173 73140',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781875590/ijknyvkpbxs8cafyjtge.png',
    mapUrl: 'https://maps.app.goo.gl/Zai7FzKXXZDadXJA8',
    description: 'Experience the warmth of central India with our curated menu — from handcrafted coffees to artisan bites, designed for the soul of Nagpur.',
    reverse: false
  },
  {
    id: 2,
    name: 'Tales & Spirits, Nashik',
    city: 'Nashik',
    address: 'College Road, Near Thatte Nagar, Nashik, Maharashtra - 422005',
    phone: '+91 92173 73653',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021120/jwmjdweqbltoqgwzyn8b.jpg',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Nashik',
    description: 'Bringing the Tales & Spirits experience to the city of vineyards — a curated blend of signature drinks, artisan food, and unforgettable vibes.',
    reverse: true
  },
  {
    id: 3,
    name: 'Tales & Spirits – All Day Bistro, SB Road',
    city: 'Pune',
    address: 'Senapati Bapat Road, Opposite ICC Trade Tower, Shivajinagar, Pune, Maharashtra - 411016',
    phone: '+91 93114 00684',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+SB+Road+Pune',
    description: 'Nestled in the iconic SB Road neighbourhood — serving signature beverages and handcrafted dishes that define Pune\'s evolving café culture.',
    reverse: false
  },
  {
    id: 4,
    name: 'Tales & Spirits – Hunters Bistro, Balewadi',
    city: 'Pune',
    address: 'Balewadi High Street, Near Cummins India, Baner-Balewadi, Pune, Maharashtra - 411045',
    phone: '+91 92173 44971',
    hours: '11:00 AM to 12:00 AM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771568988/bpiv1hvz5zpbg2h4qrxm.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Hunters+Bistro+Balewadi',
    description: 'Balewadi\'s favourite bistro lounge — a space where premium brews meet global comfort food, crafted for Pune\'s most discerning palates.',
    reverse: true
  },
  {
    id: 5,
    name: 'Tales & Spirits – Viman Nagar',
    city: 'Pune',
    address: 'Datta Mandir Chowk, Viman Nagar, Pune, Maharashtra - 411014',
    phone: '+91 92173 73554',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1777357210/ihnaslr0ai1gdkvecf4z.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Viman+Nagar',
    description: 'A vibrant social hub in Viman Nagar — featuring innovative mocktails, specialty coffees, and wood-fired gastronomy.',
    reverse: false
  },
  {
    id: 6,
    name: 'Tales & Spirits, Kolhapur',
    city: 'Kolhapur',
    address: 'Tarabai Park, Opposite Circuit House, Kolhapur, Maharashtra - 416003',
    phone: '+91 92173 44972',
    hours: '11:00 AM to 11:00 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1773427827/fqtd7w6txcqwhfmwyxwx.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Kolhapur',
    description: 'Bringing luxury café hospitality to Kolhapur — a celebration of rich flavours, artisan coffees, and elegant ambience.',
    reverse: true
  },
  {
    id: 7,
    name: 'Tales & Spirits, Magarpatta',
    city: 'Pune',
    address: 'Destination Centre, Magarpatta City, Hadapsar, Pune, Maharashtra - 411028',
    phone: '+91 99715 36568',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770020276/g8j2pvesgtc0zszdbrh9.webp',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Magarpatta',
    description: 'A modern oasis in Magarpatta — blending premium café culture with a vibrant lounge atmosphere, perfect for work, play, and everything between.',
    reverse: false
  }
];
