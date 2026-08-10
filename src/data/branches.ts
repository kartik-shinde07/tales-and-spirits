export interface Branch {
  id: string;
  name: string;
  shortName: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  whatsappUrl: string;
  hours: string;
  image: string;
  mapUrl: string;
  description: string;
  distance: string;
  parking: string;
  indoorSeating: boolean;
  outdoorSeating: boolean;
  familyFriendly: boolean;
  suitableForGroups: boolean;
  bestTimeToVisit: string;
  seatingInfo: string;
  nearbyLandmark: string;
}

export const officialBranches: Branch[] = [
  {
    id: 'nagpur',
    name: 'Tales & Spirits, Nagpur',
    shortName: 'Nagpur',
    city: 'Nagpur',
    address: 'F.NO. G-2, Himalaya Meridian P.NO. 05, Shivaji Nagar Main Road, Nagpur, Maharashtra - 440010',
    phone: '+91 92173 73140',
    whatsapp: '+91 92173 73140',
    whatsappUrl: 'https://wa.me/919217373140?text=Hello%20Tales%20%26%20Spirits%20Nagpur%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781875590/ijknyvkpbxs8cafyjtge.png',
    mapUrl: 'https://maps.app.goo.gl/Zai7FzKXXZDadXJA8',
    description: 'Experience the warmth of central India with our curated menu — from handcrafted coffees to artisan bites.',
    distance: '~3.2 km from city center',
    parking: 'Dedicated Valet & Street Parking',
    indoorSeating: true,
    outdoorSeating: true,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '7:00 PM – 10:30 PM (Evenings)',
    seatingInfo: 'AC Indoor Dining & Cozy Outdoor Terrace',
    nearbyLandmark: 'Shivaji Nagar Main Road'
  },
  {
    id: 'nashik',
    name: 'Tales & Spirits, Nashik',
    shortName: 'Nashik',
    city: 'Nashik',
    address: 'College Road, Near Thatte Nagar, Nashik, Maharashtra - 422005',
    phone: '+91 92173 73653',
    whatsapp: '+91 92173 73653',
    whatsappUrl: 'https://wa.me/919217373653?text=Hello%20Tales%20%26%20Spirits%20Nashik%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021120/jwmjdweqbltoqgwzyn8b.jpg',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Nashik',
    description: 'Bringing the Tales & Spirits experience to the city of vineyards — signature drinks and artisan food.',
    distance: '~2.1 km from College Rd junction',
    parking: 'On-Site & Valet Parking',
    indoorSeating: true,
    outdoorSeating: true,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '6:30 PM – 10:00 PM',
    seatingInfo: 'Spacious Bistro Lounge & Garden Seating',
    nearbyLandmark: 'Near Thatte Nagar Circle'
  },
  {
    id: 'sb-road',
    name: 'Tales & Spirits – All Day Bistro, SB Road',
    shortName: 'SB Road',
    city: 'Pune',
    address: 'Senapati Bapat Road, Opposite ICC Trade Tower, Shivajinagar, Pune, Maharashtra - 411016',
    phone: '+91 93114 00684',
    whatsapp: '+91 93114 00684',
    whatsappUrl: 'https://wa.me/919311400684?text=Hello%20Tales%20%26%20Spirits%20SB%20Road%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+SB+Road+Pune',
    description: 'Nestled in the iconic SB Road neighbourhood — serving signature beverages and handcrafted dishes.',
    distance: '~1.5 km from Deccan Gymkhana',
    parking: 'Valet Parking Available',
    indoorSeating: true,
    outdoorSeating: true,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '1:00 PM – 4:00 PM & 7:30 PM Onwards',
    seatingInfo: 'Two-Tier Premium All Day Bistro',
    nearbyLandmark: 'Opposite ICC Trade Tower'
  },
  {
    id: 'balewadi',
    name: 'Tales & Spirits – Hunters Bistro, Balewadi',
    shortName: 'Hunters Bistro, Balewadi',
    city: 'Pune',
    address: 'Balewadi High Street, Near Cummins India, Baner-Balewadi, Pune, Maharashtra - 411045',
    phone: '+91 92173 44971',
    whatsapp: '+91 92173 44971',
    whatsappUrl: 'https://wa.me/919217344971?text=Hello%20Tales%20%26%20Spirits%20Balewadi%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 12:00 AM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771568988/bpiv1hvz5zpbg2h4qrxm.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Hunters+Bistro+Balewadi',
    description: 'Balewadi\'s favourite bistro lounge — where premium brews meet global comfort food.',
    distance: '~0.5 km from Balewadi High Street',
    parking: 'Basement & Valet Parking',
    indoorSeating: true,
    outdoorSeating: true,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '8:00 PM – 11:30 PM (Late Evenings)',
    seatingInfo: 'High-Lounge Dining & Open Deck',
    nearbyLandmark: 'Near Cummins India Office'
  },
  {
    id: 'viman-nagar',
    name: 'Tales & Spirits – Viman Nagar',
    shortName: 'Viman Nagar',
    city: 'Pune',
    address: 'Datta Mandir Chowk, Viman Nagar, Pune, Maharashtra - 411014',
    phone: '+91 92173 73554',
    whatsapp: '+91 92173 73554',
    whatsappUrl: 'https://wa.me/919217373554?text=Hello%20Tales%20%26%20Spirits%20Viman%20Nagar%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1777357210/ihnaslr0ai1gdkvecf4z.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Viman+Nagar',
    description: 'A vibrant social hub featuring innovative mocktails, specialty coffees, and wood-fired gastronomy.',
    distance: '~1.8 km from Phoenix Marketcity',
    parking: 'Dedicated Car & Bike Parking',
    indoorSeating: true,
    outdoorSeating: false,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '6:00 PM – 10:00 PM',
    seatingInfo: 'Modern Air-Conditioned Café Dining',
    nearbyLandmark: 'Datta Mandir Chowk'
  },
  {
    id: 'kolhapur',
    name: 'Tales & Spirits, Kolhapur',
    shortName: 'Kolhapur',
    city: 'Kolhapur',
    address: 'Tarabai Park, Opposite Circuit House, Kolhapur, Maharashtra - 416003',
    phone: '+91 92173 44972',
    whatsapp: '+91 92173 44972',
    whatsappUrl: 'https://wa.me/919217344972?text=Hello%20Tales%20%26%20Spirits%20Kolhapur%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 11:00 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1773427827/fqtd7w6txcqwhfmwyxwx.png',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Kolhapur',
    description: 'Bringing luxury café hospitality to Kolhapur — a celebration of rich flavours and artisan coffees.',
    distance: '~1.2 km from Tarabai Park Circle',
    parking: 'Spacious On-Site Parking',
    indoorSeating: true,
    outdoorSeating: true,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '7:00 PM – 10:30 PM',
    seatingInfo: 'Heritage-Inspired Indoor & Courtyard Dining',
    nearbyLandmark: 'Opposite Government Circuit House'
  },
  {
    id: 'magarpatta',
    name: 'Tales & Spirits, Magarpatta',
    shortName: 'Magarpatta',
    city: 'Pune',
    address: 'Destination Centre, Magarpatta City, Hadapsar, Pune, Maharashtra - 411028',
    phone: '+91 99715 36568',
    whatsapp: '+91 99715 36568',
    whatsappUrl: 'https://wa.me/919971536568?text=Hello%20Tales%20%26%20Spirits%20Magarpatta%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    hours: '11:00 AM to 11:30 PM',
    image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770020276/g8j2pvesgtc0zszdbrh9.webp',
    mapUrl: 'https://maps.google.com/?q=Tales+and+Spirits+Magarpatta',
    description: 'A modern oasis in Magarpatta — blending premium café culture with a vibrant lounge atmosphere.',
    distance: '~0.3 km inside Destination Centre',
    parking: 'Destination Centre Multi-Level Parking',
    indoorSeating: true,
    outdoorSeating: true,
    familyFriendly: true,
    suitableForGroups: true,
    bestTimeToVisit: '12:30 PM – 3:30 PM & 7:00 PM Onwards',
    seatingInfo: 'Contemporary Lounge & Plaza Seating',
    nearbyLandmark: 'Destination Centre Main Plaza'
  }
];
