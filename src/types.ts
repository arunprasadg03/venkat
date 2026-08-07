export type TripType = 'one-way' | 'round-trip' | 'multi-city';

export type CabinClass = 'private-jet' | 'first' | 'business' | 'premium-economy' | 'economy';

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface SearchParams {
  tripType: TripType;
  from: Airport;
  to: Airport;
  departureDate: string;
  returnDate: string;
  passengers: number;
  cabinClass: CabinClass;
  promoCode?: string;
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  aircraftType: string;
  isPrivateJet: boolean;
  from: Airport;
  to: Airport;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  stopoverInfo?: string;
  price: number;
  currency: string;
  rating: number;
  reviewsCount: number;
  baggageAllowance: string;
  refundPolicy: string;
  availableSeats: number;
  amenities: string[];
}

export interface Seat {
  id: string;
  row: number;
  col: string;
  type: 'standard' | 'premium' | 'club' | 'vip';
  status: 'available' | 'reserved' | 'selected';
  price: number;
  legroom: string;
  isWindow: boolean;
  isAisle: boolean;
}

export interface Passenger {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  nationality: string;
  passportNumber: string;
  dateOfBirth: string;
  gender: string;
  emergencyContact: string;
}

export interface AddonOption {
  id: string;
  name: string;
  description: string;
  price: number;
  iconName: string;
}

export interface Booking {
  bookingId: string;
  ticketNumber: string;
  flight: Flight;
  passengers: Passenger[];
  selectedSeats: Seat[];
  selectedAddons: AddonOption[];
  tripType: TripType;
  departureDate: string;
  returnDate?: string;
  totalAmount: number;
  discountAmount: number;
  taxAmount: number;
  paymentMethod: string;
  bookingDate: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  qrData: string;
}

export interface Destination {
  id: string;
  city: string;
  country: string;
  image: string;
  startingPrice: number;
  flightDuration: string;
  tag: string;
  description: string;
}

export interface Deal {
  id: string;
  title: string;
  discountTag: string;
  description: string;
  code: string;
  expiryDate: string;
  bgGradient: string;
  image: string;
}
