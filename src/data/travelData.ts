export type PageId = 'home' | 'about' | 'services' | 'vehicles' | 'gallery' | 'contact';

export interface VehicleItem {
  id: string;
  name: string;
  category: 'sedan' | 'mpv' | 'coach';
  categoryLabel: string;
  seats: string;
  luggage: string;
  acType: string;
  outstationRate: string;
  localPackage: string;
  image: string;
  alt: string;
  idealFor: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  rateNote: string;
  tripType: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'fleet' | 'journeys';
  caption: string;
  location: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard';
}

export interface OutstationRoute {
  id: string;
  from: string;
  to: string;
  distanceKm: string;
  driveTime: string;
  startingFare: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  route: string;
}

export const BUSINESS_INFO = {
  name: 'Eram Tours and Travels',
  shortName: 'Eram Tours & Travels',
  tagline: 'Your Journey, Our Responsibility!',
  subTagline: 'Comfortable rides. Reliable travel. Memorable journeys.',
  phoneRaw: '8104023850',
  phoneDisplay: '+91 81040 23850',
  whatsappNumber: '918104023850',
  email: 'shaikhshoeb1676@gmail.com',
  address: '59/8 Sai Baba Nagar, New Sansar Bakery, 90 Feet Road, Dharavi 400017, Mumbai',
  city: 'Mumbai, Maharashtra',
  hours: 'Open 24 Hours · 7 Days a Week',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_mumbai_highway_1796218921382.jpg',
  alt: 'White executive MPV from Eram Tours and Travels crossing the Bandra-Worli Sea Link in Mumbai at morning golden hour',
};

export const VEHICLES: VehicleItem[] = [
  {
    id: 'dzire-sedan',
    name: 'Maruti Suzuki Dzire / Etios',
    category: 'sedan',
    categoryLabel: 'Compact Sedan',
    seats: '4+1 Seater',
    luggage: '3 Cabin Bags',
    acType: 'Dual-Zone AC',
    outstationRate: '₹12 / km',
    localPackage: '₹2,200 (8 Hr / 80 km)',
    image: '/src/assets/images/fleet_sedan_dzire_1796218922804.jpg',
    alt: 'Clean white Maruti Suzuki Dzire sedan parked outside a modern Mumbai hotel entrance',
    idealFor: 'Airport pickups, daily corporate commutes, and couple getaways to Lonavala or Pune.',
    highlights: ['Clean fabric upholstery', 'GPS tracked dispatch', 'Fastag enabled'],
  },
  {
    id: 'ertiga-mpv',
    name: 'Maruti Suzuki Ertiga',
    category: 'mpv',
    categoryLabel: 'Family MPV',
    seats: '6+1 Seater',
    luggage: '4 Suitcases',
    acType: 'Roof-Vented Rear AC',
    outstationRate: '₹15 / km',
    localPackage: '₹2,800 (8 Hr / 80 km)',
    image: '/src/assets/images/fleet_mpv_ertiga_1796218922955.jpg',
    alt: 'Spotless white 7-seater family MPV parked outside a residential portico in bright daylight',
    idealFor: 'Family weekend trips to Shirdi, Nashik, Mahabaleshwar, and Mumbai city group rides.',
    highlights: ['Foldable 3rd-row luggage space', 'Smooth highway suspension', 'USB charging ports'],
  },
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'mpv',
    categoryLabel: 'Executive MPV',
    seats: '7+1 Seater',
    luggage: '5 Large Suitcases',
    acType: 'Climate Control AC',
    outstationRate: '₹19 / km',
    localPackage: '₹3,600 (8 Hr / 80 km)',
    image: '/src/assets/images/fleet_innova_crysta_1796218922590.jpg',
    alt: 'White executive Toyota Innova Crysta parked at the airport terminal arrival zone',
    idealFor: 'VIP airport transfers, corporate delegations, wedding guest logistics, and Goa road trips.',
    highlights: ['Captain seats in middle row', 'Extra legroom for long routes', 'Uniformed senior chauffeur'],
  },
  {
    id: 'tempo-traveller',
    name: 'Force Tempo Traveller (17-Seater)',
    category: 'coach',
    categoryLabel: 'Group Coach',
    seats: '17+1 Seater',
    luggage: '18 Bags Rear Boot',
    acType: 'Full Cabin Ducted AC',
    outstationRate: '₹26 / km',
    localPackage: '₹6,200 (8 Hr / 80 km)',
    image: '/src/assets/images/fleet_tempo_traveller_1796218923607.jpg',
    alt: 'Modern white 17-seater Tempo Traveller coach parked at a scenic Western Ghats mountain viewpoint',
    idealFor: 'Large family weddings, college excursions, corporate offsites, and multi-day pilgrimage tours.',
    highlights: ['Pushback reclining seats', 'High-roof standing cabin', 'Dedicated luggage carrier'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'airport-transfers',
    number: '01',
    title: 'Mumbai Airport Transfers (T1 & T2)',
    summary: 'On-time pickups and drop-offs at Chhatrapati Shivaji Maharaj International Airport and Navi Mumbai corridors.',
    details: 'Flight-schedule tracking ensures your chauffeur waits at the arrival bay without rush or confusion. Zero surge pricing regardless of late-night or early-morning landing times.',
    rateNote: 'Starting ₹850 within Mumbai city limits',
    tripType: 'Airport Transfer',
  },
  {
    id: 'outstation-tours',
    number: '02',
    title: 'Outstation & Hill Station Trips',
    summary: 'Round-trip and one-way highway cabs from Mumbai to Pune, Lonavala, Mahabaleshwar, Shirdi, Nashik, and Goa.',
    details: 'Experienced highway chauffeurs familiar with Ghat roads and expressways. Transparent per-kilometer billing with clear driver allowance terms disclosed before dispatch.',
    rateNote: 'From ₹12 / km (Sedan) · ₹15 / km (Ertiga)',
    tripType: 'Outstation Trip',
  },
  {
    id: 'local-hourly',
    number: '03',
    title: 'Mumbai Local Hourly Rentals',
    summary: 'Flexible 8-hour / 80 km and 12-hour / 120 km packages for meetings, family shopping, hospital visits, or city tours.',
    details: 'Keep one dedicated car and driver throughout your Mumbai errands from Colaba and BKC to Bandra, Dharavi, Powai, Thane, and Navi Mumbai.',
    rateNote: '8 Hr / 80 km packages from ₹2,200',
    tripType: 'Local Mumbai Rental',
  },
  {
    id: 'corporate-commute',
    number: '04',
    title: 'Corporate & Business Travel',
    summary: 'Monthly executive cab retainers, client airport hospitality, and conference fleet coordination across BKC and South Mumbai.',
    details: 'Priority morning dispatch, clean late-model sedans and Innova Crystas, and consolidated monthly billing support for offices and hospitality desks.',
    rateNote: 'Custom monthly & per-trip corporate billing',
    tripType: 'Corporate Booking',
  },
  {
    id: 'wedding-events',
    number: '05',
    title: 'Wedding & Family Event Fleet',
    summary: 'Coordinated multiple-car and Tempo Traveller convoys for guest airport pickups, baraat logistics, and venue transfers.',
    details: 'Single-point dispatch coordination via WhatsApp so every relative and out-of-town guest arrives on schedule across Mumbai venues.',
    rateNote: 'Multi-vehicle packages available on request',
    tripType: 'Wedding / Event Fleet',
  },
  {
    id: 'pilgrimage-packages',
    number: '06',
    title: 'Pilgrimage & Group Yatra Tours',
    summary: 'Comfortable family packages to Shirdi, Trimbakeshwar, Bhimashankar, Ajmer, and Konkan coastal temples.',
    details: 'Rest-stop planning tailored for senior citizens and families with spacious Innova Crysta and 17-seater Tempo Traveller options.',
    rateNote: '2-day to 7-day custom itinerary pricing',
    tripType: 'Outstation Trip',
  },
];

export const POPULAR_ROUTES: OutstationRoute[] = [
  { id: 'r1', from: 'Mumbai', to: 'Pune', distanceKm: '150 km', driveTime: '3 hrs 15 mins', startingFare: '₹2,600' },
  { id: 'r2', from: 'Mumbai', to: 'Lonavala & Khandala', distanceKm: '85 km', driveTime: '2 hrs 00 mins', startingFare: '₹2,400' },
  { id: 'r3', from: 'Mumbai', to: 'Shirdi Sai Baba', distanceKm: '245 km', driveTime: '4 hrs 45 mins', startingFare: '₹4,800' },
  { id: 'r4', from: 'Mumbai', to: 'Nashik & Trimbak', distanceKm: '175 km', driveTime: '3 hrs 45 mins', startingFare: '₹3,600' },
  { id: 'r5', from: 'Mumbai', to: 'Mahabaleshwar', distanceKm: '260 km', driveTime: '5 hrs 30 mins', startingFare: '₹5,400' },
  { id: 'r6', from: 'Mumbai', to: 'Goa (North / South)', distanceKm: '585 km', driveTime: '10 hrs 30 mins', startingFare: '₹12,500' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Bandra-Worli Sea Link Morning Transit',
    category: 'journeys',
    caption: 'Early morning airport and South Mumbai expressway runs across the Sea Link.',
    location: 'Mumbai Sea Link',
    image: '/src/assets/images/hero_mumbai_highway_1796218921382.jpg',
    alt: 'Executive white MPV driving across Bandra-Worli Sea Link at sunrise',
    aspect: 'wide',
  },
  {
    id: 'g2',
    title: 'Airport T1 & T2 Executive Pickup',
    category: 'fleet',
    caption: 'Toyota Innova Crysta staged outside Terminal Arrivals for punctual guest reception.',
    location: 'CSMIA Mumbai Airport',
    image: '/src/assets/images/fleet_innova_crysta_1796218922590.jpg',
    alt: 'White Toyota Innova Crysta ready outside Terminal 1 Arrivals',
    aspect: 'standard',
  },
  {
    id: 'g3',
    title: 'Western Ghats Group Excursion',
    category: 'fleet',
    caption: '17-Seater Tempo Traveller operating weekend family and corporate tours through Lonavala.',
    location: 'Sahyadri Hills, Lonavala',
    image: '/src/assets/images/fleet_tempo_traveller_1796218923607.jpg',
    alt: 'White 17-seater Tempo Traveller parked overlooking green Sahyadri mountain valleys',
    aspect: 'standard',
  },
  {
    id: 'g4',
    title: 'Konkan Coastal Highway Route',
    category: 'journeys',
    caption: 'Scenic Arabian Sea drives towards Alibaug, Ratnagiri, Ganpatipule, and Goa.',
    location: 'Konkan Coast, Maharashtra',
    image: '/src/assets/images/gallery_coastal_journey_1796218922812.jpg',
    alt: 'Winding asphalt coastal highway overlooking blue Arabian Sea waters',
    aspect: 'wide',
  },
  {
    id: 'g5',
    title: 'Corporate & Hotel Sedan Fleet',
    category: 'fleet',
    caption: 'Spotless air-conditioned compact sedans tailored for BKC and city business rides.',
    location: 'BKC & Central Mumbai',
    image: '/src/assets/images/fleet_sedan_dzire_1796218922804.jpg',
    alt: 'White compact sedan parked at a glass hotel portico',
    aspect: 'standard',
  },
  {
    id: 'g6',
    title: 'Family Doorstep Pickup',
    category: 'fleet',
    caption: 'Spacious 7-seater MPV arriving right at your doorstep for multi-day family travel.',
    location: 'Dharavi & Bandra Suburbs',
    image: '/src/assets/images/fleet_mpv_ertiga_1796218922955.jpg',
    alt: 'White 7-seater family MPV parked on a clean residential driveway',
    aspect: 'standard',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote: 'Booked an Innova Crysta at 4:30 AM from Bandra to Mumbai T2 for my parents. The driver arrived 15 minutes early, helped with four heavy bags, and kept the cabin spotless.',
    name: 'Imran Qureshi',
    role: 'Operations Lead, BKC Logistics',
    route: 'Bandra to Mumbai Airport T2',
  },
  {
    id: 't2',
    quote: 'We hired a 17-seater Tempo Traveller for a two-day family trip to Shirdi and Nashik. Clear pricing before the trip with zero hidden toll surprises at the end.',
    name: 'Sneha Kulkarni',
    role: 'School Coordinator, Sion',
    route: 'Mumbai – Shirdi – Nashik',
  },
  {
    id: 't3',
    quote: 'Whenever out-of-town clients visit our Dharavi manufacturing unit, Eram Tours handles all hotel and Pune highway transfers reliably over WhatsApp.',
    name: 'Farhan Merchant',
    role: 'Director, Leathercraft Exports',
    route: 'Dharavi – BKC – Pune',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
