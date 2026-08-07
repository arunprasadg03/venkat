import { Airport, Flight, Destination, Deal, AddonOption, Seat, Booking } from '../types';
import statueLibertyImg from '../assets/images/statue_liberty_nyc_1785312372754.jpg';
import aspenSunsetImg from '../assets/images/aspen_sunset_ski_1785313232402.jpg';
import zurichAerialImg from '../assets/images/zurich_aerial_lake_1785313430768.jpg';

export const SAMPLE_AIRPORTS: Airport[] = [
  { code: 'JFK', name: 'John F. Kennedy Intl', city: 'New York', country: 'United States' },
  { code: 'TEB', name: 'Teterboro Executive Airport', city: 'New York (Private)', country: 'United States' },
  { code: 'IAD', name: 'Dulles Executive Jet Center', city: 'Washington D.C. (Private)', country: 'United States' },
  { code: 'LHR', name: 'London Heathrow', city: 'London', country: 'United Kingdom' },
  { code: 'FAB', name: 'Farnborough Airport', city: 'London (Private)', country: 'United Kingdom' },
  { code: 'CDG', name: 'Paris Charles de Gaulle', city: 'Paris', country: 'France' },
  { code: 'LBG', name: 'Paris Le Bourget Airport', city: 'Paris (Private)', country: 'France' },
  { code: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'United Arab Emirates' },
  { code: 'DWC', name: 'Al Maktoum Intl Jet Port', city: 'Dubai (Private)', country: 'United Arab Emirates' },
  { code: 'HND', name: 'Tokyo Haneda', city: 'Tokyo', country: 'Japan' },
  { code: 'ZRH', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland' },
  { code: 'ASE', name: 'Aspen Pitkin County', city: 'Aspen', country: 'United States' },
  { code: 'MLE', name: 'Velana International', city: 'Maldives', country: 'Maldives' },
  { code: 'NCE', name: 'Nice Côte d\'Azur', city: 'Nice / Cannes', country: 'France' },
];

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'SE-901',
    airline: 'SkyElite Charter',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'SE-7800',
    aircraftType: 'Gulfstream G650ER',
    isPrivateJet: true,
    from: SAMPLE_AIRPORTS[1], // TEB New York
    to: SAMPLE_AIRPORTS[3], // FAB London
    departureTime: '09:30 AM',
    arrivalTime: '09:15 PM',
    duration: '6h 45m',
    stops: 0,
    price: 8450,
    currency: '$',
    rating: 4.98,
    reviewsCount: 142,
    baggageAllowance: '3x 32kg + Ski/Golf Gear',
    refundPolicy: 'Full refund up to 24h prior',
    availableSeats: 8,
    amenities: ['Private VIP Suite', 'Gourmet Catering', 'Starlink Satellite Wi-Fi', 'Pet Friendly', 'Chauffeur Transfer']
  },
  {
    id: 'SE-902',
    airline: 'SkyElite Executive',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'SE-6500',
    aircraftType: 'Bombardier Global 7500',
    isPrivateJet: true,
    from: SAMPLE_AIRPORTS[1], // TEB
    to: SAMPLE_AIRPORTS[5], // LBG Paris
    departureTime: '11:00 AM',
    arrivalTime: '11:30 PM',
    duration: '7h 30m',
    stops: 0,
    price: 9200,
    currency: '$',
    rating: 5.0,
    reviewsCount: 98,
    baggageAllowance: 'Unrestricted Hold Space',
    refundPolicy: 'Full refund or free rescheduling',
    availableSeats: 12,
    amenities: ['Master Bedroom', 'Full Galley Kitchen', 'Starlink Wi-Fi', 'Private Bathroom & Shower']
  },
  {
    id: 'SE-903',
    airline: 'SkyBook Express Jet',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'SB-302',
    aircraftType: 'Cessna Citation X+',
    isPrivateJet: true,
    from: SAMPLE_AIRPORTS[1], // TEB
    to: SAMPLE_AIRPORTS[10], // ASE Aspen
    departureTime: '08:15 AM',
    arrivalTime: '10:45 AM',
    duration: '4h 30m',
    stops: 0,
    price: 4950,
    currency: '$',
    rating: 4.92,
    reviewsCount: 215,
    baggageAllowance: '2x 25kg Heavy Luggage',
    refundPolicy: 'Refundable up to 12h prior',
    availableSeats: 6,
    amenities: ['Club Seating', 'Hot Meals', 'High Speed Wi-Fi', 'Direct Runway Boarding']
  },
  {
    id: 'SK-101',
    airline: 'Emirates Airways',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'EK-202',
    aircraftType: 'Airbus A380-800',
    isPrivateJet: false,
    from: SAMPLE_AIRPORTS[0], // JFK
    to: SAMPLE_AIRPORTS[6], // DXB
    departureTime: '11:20 PM',
    arrivalTime: '07:30 PM (+1)',
    duration: '12h 10m',
    stops: 0,
    price: 1280,
    currency: '$',
    rating: 4.8,
    reviewsCount: 1420,
    baggageAllowance: '2x 23kg Checked Bags',
    refundPolicy: 'Flexible Rebooking Available',
    availableSeats: 24,
    amenities: ['In-flight Entertainment', 'Onboard Lounge', 'Wi-Fi Available', 'Gourmet Dining']
  },
  {
    id: 'SK-102',
    airline: 'Air France Luxury',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'AF-023',
    aircraftType: 'Boeing 787-9 Dreamliner',
    isPrivateJet: false,
    from: SAMPLE_AIRPORTS[0], // JFK
    to: SAMPLE_AIRPORTS[4], // CDG
    departureTime: '06:40 PM',
    arrivalTime: '08:00 AM (+1)',
    duration: '7h 20m',
    stops: 0,
    price: 890,
    currency: '$',
    rating: 4.7,
    reviewsCount: 950,
    baggageAllowance: '2x 23kg',
    refundPolicy: 'Refundable with $100 fee',
    availableSeats: 18,
    amenities: ['Lie-flat Seats', 'French Wine & Champagne', 'Noise-canceling Headsets']
  },
  {
    id: 'SE-904',
    airline: 'SkyElite Shuttle',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'SE-4400',
    aircraftType: 'Embraer Phenom 300E',
    isPrivateJet: true,
    from: SAMPLE_AIRPORTS[1], // TEB
    to: SAMPLE_AIRPORTS[2], // IAD Washington D.C.
    departureTime: '10:00 AM',
    arrivalTime: '11:15 AM',
    duration: '1h 15m',
    stops: 0,
    price: 3800,
    currency: '$',
    rating: 4.96,
    reviewsCount: 88,
    baggageAllowance: '2x 30kg + Garment Bags',
    refundPolicy: 'Full refund up to 12h prior',
    availableSeats: 6,
    amenities: ['Executive Leather Seating', 'In-flight Espresso Bar', 'Starlink Wi-Fi', 'Direct Tarmac Escort']
  },
  {
    id: 'SK-103',
    airline: 'Swiss International',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'LX-017',
    aircraftType: 'Boeing 777-300ER',
    isPrivateJet: false,
    from: SAMPLE_AIRPORTS[0], // JFK
    to: SAMPLE_AIRPORTS[9], // ZRH
    departureTime: '04:25 PM',
    arrivalTime: '06:10 AM (+1)',
    duration: '7h 45m',
    stops: 0,
    price: 980,
    currency: '$',
    rating: 4.85,
    reviewsCount: 810,
    baggageAllowance: '2x 32kg Premium First',
    refundPolicy: 'Free cancellation within 48h',
    availableSeats: 14,
    amenities: ['Swiss Chocolates', 'Private Cabin Suites', 'High-Speed Wi-Fi']
  }
];

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'dest-ny',
    city: 'New York',
    country: 'United States',
    image: statueLibertyImg,
    startingPrice: 3200,
    flightDuration: 'Direct Charter',
    tag: 'Statue of Liberty & NYC Skyline',
    description: 'Land at Teterboro Executive Airport with seamless helicopter transfer directly into Manhattan.'
  },
  {
    id: 'dest-1',
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    startingPrice: 890,
    flightDuration: '7h 20m',
    tag: 'Romance & Culture',
    description: 'Fly directly to Paris Le Bourget for seamless VIP terminal access and Eiffel Tower views.'
  },
  {
    id: 'dest-2',
    city: 'Aspen',
    country: 'United States',
    image: aspenSunsetImg,
    startingPrice: 4950,
    flightDuration: '4h 30m',
    tag: 'Private Jet Luxury Ski',
    description: 'Bypass ski queues and land directly at Aspen Pitkin County Airport with full equipment handling.'
  },
  {
    id: 'dest-3',
    city: 'Dubai',
    country: 'United Arab Emirates',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    startingPrice: 1280,
    flightDuration: '12h 10m',
    tag: 'Modern Architecture & VIP',
    description: 'Experience ultra-luxury shopping, desert retreats, and Al Maktoum private jet facilities.'
  },
  {
    id: 'dest-4',
    city: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    startingPrice: 3200,
    flightDuration: '15h 45m',
    tag: 'Tropical Private Island',
    description: 'Direct seaplane connections and secluded overwater villas with bespoke concierge services.'
  },
  {
    id: 'dest-5',
    city: 'Zurich',
    country: 'Switzerland',
    image: zurichAerialImg,
    startingPrice: 980,
    flightDuration: '7h 45m',
    tag: 'Alpine Elegance',
    description: 'Explore the Swiss Alps and luxury watchmaking hubs with effortless charter transfers.'
  },
  {
    id: 'dest-6',
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    startingPrice: 1650,
    flightDuration: '13h 50m',
    tag: 'Culinary & Technology',
    description: 'Immerse yourself in Michelin-starred gastronomy and serene Japanese gardens.'
  }
];

export const SPECIAL_DEALS: Deal[] = [
  {
    id: 'deal-1',
    title: 'Private Jet Empty Leg Deal',
    discountTag: '40% OFF',
    description: 'Fly New York (TEB) to London (FAB) on a Gulfstream G650ER at unmatchable empty leg pricing.',
    code: 'SKYEMPTY40',
    expiryDate: 'Limited 3 Slots',
    bgGradient: 'from-slate-900 to-indigo-950',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'deal-2',
    title: 'First & Business Class Upgrade',
    discountTag: '20% OFF',
    description: 'Save 20% on all transatlantic commercial flights with complimentary lounge and priority boarding.',
    code: 'SKY20OFF',
    expiryDate: 'Ends Sunday',
    bgGradient: 'from-blue-900 to-sky-950',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'deal-3',
    title: 'Aspen Winter Charter Package',
    discountTag: 'BONUS $1,500',
    description: 'Book a round-trip ski charter to Aspen and receive $1,500 in in-flight gourmet and ski transport credits.',
    code: 'ASPENVIP',
    expiryDate: 'Seasonal Offer',
    bgGradient: 'from-slate-800 to-slate-900',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'
  }
];

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'addon-baggage',
    name: 'Excess Hold Cargo / Sports Gear',
    description: 'Unlimited weight hold capacity for golf bags, ski sets, or luxury trunks.',
    price: 150,
    iconName: 'Luggage'
  },
  {
    id: 'addon-chauffeur',
    name: 'Private Chauffeur Airport Transfer',
    description: 'Luxury Maybach or Rolls-Royce tarmac pick-up and hotel drop-off.',
    price: 320,
    iconName: 'Car'
  },
  {
    id: 'addon-gourmet',
    name: 'Michelin-Starred In-Flight Catering',
    description: 'Custom 5-course wine pairing menu curated by top international chefs.',
    price: 280,
    iconName: 'Utensils'
  },
  {
    id: 'addon-wifi',
    name: 'Starlink Ultra-Fast Satellite Wi-Fi',
    description: 'Uncapped 200Mbps connection for live streaming and 4K video conferencing.',
    price: 95,
    iconName: 'Wifi'
  },
  {
    id: 'addon-insurance',
    name: 'Comprehensive SkyCare Travel Insurance',
    description: 'Full trip cancellation, medical coverage, and delay compensation.',
    price: 180,
    iconName: 'ShieldCheck'
  },
  {
    id: 'addon-lounge',
    name: 'VIP Private Terminal Lounge Access',
    description: 'Bypass crowded terminals with dedicated immigration and private suites.',
    price: 210,
    iconName: 'Crown'
  }
];

export const GENERATE_SEATS = (isPrivateJet: boolean): Seat[] => {
  const seats: Seat[] = [];
  if (isPrivateJet) {
    // Private jet club seating (12 seats total in luxury layout)
    for (let r = 1; r <= 4; r++) {
      ['A', 'B', 'C'].forEach((c) => {
        const isSelected = r === 1 && c === 'A';
        seats.push({
          id: `${r}${c}`,
          row: r,
          col: c,
          type: r === 1 ? 'vip' : 'club',
          status: isSelected ? 'selected' : (r === 2 && c === 'B' ? 'reserved' : 'available'),
          price: r === 1 ? 450 : 250,
          legroom: '64 in (Executive Lounge)',
          isWindow: c === 'A' || c === 'C',
          isAisle: c === 'B'
        });
      });
    }
  } else {
    // Commercial flight 6 rows of 3x3
    for (let r = 1; r <= 8; r++) {
      ['A', 'B', 'C', 'D', 'E', 'F'].forEach((c) => {
        const isFirstRow = r <= 2;
        seats.push({
          id: `${r}${c}`,
          row: r,
          col: c,
          type: isFirstRow ? 'premium' : 'standard',
          status: (r === 3 && c === 'A') || (r === 5 && c === 'D') ? 'reserved' : (r === 1 && c === 'A' ? 'selected' : 'available'),
          price: isFirstRow ? 120 : 45,
          legroom: isFirstRow ? '42 in' : '34 in',
          isWindow: c === 'A' || c === 'F',
          isAisle: c === 'C' || c === 'D'
        });
      });
    }
  }
  return seats;
};

export const MOCK_INITIAL_BOOKING: Booking = {
  bookingId: 'SE-891024',
  ticketNumber: '023-8912049102',
  flight: MOCK_FLIGHTS[0],
  passengers: [
    {
      firstName: 'Jonathan',
      lastName: 'Vane',
      email: 'jonathan.vane@skyelite.com',
      mobile: '+1 (555) 019-2834',
      nationality: 'United States',
      passportNumber: 'A92019384',
      dateOfBirth: '1988-04-12',
      gender: 'Male',
      emergencyContact: '+1 (555) 902-1823'
    }
  ],
  selectedSeats: [
    {
      id: '1A',
      row: 1,
      col: 'A',
      type: 'vip',
      status: 'selected',
      price: 450,
      legroom: '64 in',
      isWindow: true,
      isAisle: false
    }
  ],
  selectedAddons: [ADDON_OPTIONS[1], ADDON_OPTIONS[3]],
  tripType: 'one-way',
  departureDate: '2026-08-15',
  totalAmount: 9315,
  discountAmount: 0,
  taxAmount: 420,
  paymentMethod: 'Credit Card (**** 8812)',
  bookingDate: '2026-07-29',
  status: 'Confirmed',
  qrData: 'SKYELITE-TICKET-SE-891024-JFK-FAB-2026'
};
