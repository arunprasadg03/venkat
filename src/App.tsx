import React, { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { FlightSearchCard } from './components/FlightSearchCard';
import { FlightResults } from './components/FlightResults';
import { SeatSelectionModal } from './components/SeatSelectionModal';
import { PassengerDetailsForm } from './components/PassengerDetailsForm';
import { AddonsSelection } from './components/AddonsSelection';
import { PaymentModal } from './components/PaymentModal';
import { BookingConfirmationModal } from './components/BookingConfirmationModal';
import { PopularDestinations } from './components/PopularDestinations';
import { SpecialDeals } from './components/SpecialDeals';
import { RatesAndBenefits } from './components/RatesAndBenefits';
import { FaqSection } from './components/FaqSection';
import { MyBookingsDashboard } from './components/MyBookingsDashboard';
import { AiTravelAssistantModal } from './components/AiTravelAssistantModal';

import { Flight, SearchParams, Seat, Passenger, AddonOption, Booking, Destination, Deal } from './types';
import { MOCK_FLIGHTS, MOCK_INITIAL_BOOKING, SAMPLE_AIRPORTS } from './data/mockData';
import { Sparkles, Bot, Plane, ShieldCheck, PhoneCall, HelpCircle } from 'lucide-react';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, userBookings, syncBooking } = useAuth();

  // Navigation & View state
  const [activeView, setActiveView] = useState<'home' | 'results' | 'booking-flow' | 'my-trips'>('home');
  const [currentStep, setCurrentStep] = useState<'seat' | 'passengers' | 'addons' | 'payment'>('seat');

  // Search Parameters
  const [searchParams, setSearchParams] = useState<SearchParams>({
    tripType: 'one-way',
    from: SAMPLE_AIRPORTS[1], // TEB
    to: SAMPLE_AIRPORTS[3], // FAB
    departureDate: '2026-08-15',
    returnDate: '',
    passengers: 2,
    cabinClass: 'private-jet',
    promoCode: ''
  });

  // Selected Booking Flow Objects
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  
  // Bookings state
  const [localBookings, setLocalBookings] = useState<Booking[]>([MOCK_INITIAL_BOOKING]);
  const [activeConfirmedBooking, setActiveConfirmedBooking] = useState<Booking | null>(null);

  // Combined bookings from Firestore and local state
  const combinedBookings = React.useMemo(() => {
    const map = new Map<string, Booking>();
    // First add local bookings
    localBookings.forEach((b) => map.set(b.bookingId, b));
    // Then add/override with user's Firestore synced bookings
    userBookings.forEach((b) => map.set(b.bookingId, b));
    return Array.from(map.values());
  }, [localBookings, userBookings]);

  // Modals
  const [showAiModal, setShowAiModal] = useState<boolean>(false);

  // Handlers
  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setActiveView('results');
    setTimeout(() => {
      const el = document.getElementById('flights-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    setCurrentStep('seat');
    setActiveView('booking-flow');
  };

  const handleConfirmSeats = (seats: Seat[]) => {
    setSelectedSeats(seats);
    setCurrentStep('passengers');
  };

  const handleSubmitPassengers = (passengerList: Passenger[]) => {
    setPassengers(passengerList);
    setCurrentStep('addons');
  };

  const handleToggleAddon = (addon: AddonOption) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handlePaymentSuccess = (paymentInfo: { method: string; totalAmount: number; discount: number }) => {
    if (!selectedFlight) return;

    const newBooking: Booking = {
      bookingId: `SE-${Math.floor(100000 + Math.random() * 900000)}`,
      ticketNumber: `023-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      flight: selectedFlight,
      passengers: passengers,
      selectedSeats: selectedSeats,
      selectedAddons: selectedAddons,
      tripType: searchParams.tripType,
      departureDate: searchParams.departureDate,
      returnDate: searchParams.returnDate,
      totalAmount: paymentInfo.totalAmount,
      discountAmount: paymentInfo.discount,
      taxAmount: Math.round(paymentInfo.totalAmount * 0.08),
      paymentMethod: paymentInfo.method,
      bookingDate: new Date().toISOString().split('T')[0],
      status: 'Confirmed',
      qrData: `SKYELITE-TICKET-${selectedFlight.flightNumber}-${searchParams.departureDate}`
    };

    setLocalBookings([newBooking, ...localBookings]);
    syncBooking(newBooking);
    setActiveConfirmedBooking(newBooking);
    setActiveView('home');
  };

  const handleSelectDestination = (dest: Destination) => {
    const matchedFlight = MOCK_FLIGHTS.find(
      (f) => f.to.city.toLowerCase().includes(dest.city.toLowerCase()) || f.to.country.toLowerCase().includes(dest.country.toLowerCase())
    );
    if (matchedFlight) {
      setSearchParams({
        ...searchParams,
        to: matchedFlight.to
      });
      handleSelectFlight(matchedFlight);
    } else {
      setActiveView('results');
    }
  };

  const handleSelectDeal = (deal: Deal) => {
    setSearchParams({
      ...searchParams,
      promoCode: deal.code,
      cabinClass: 'private-jet'
    });
    const firstJet = MOCK_FLIGHTS.find((f) => f.isPrivateJet) || MOCK_FLIGHTS[0];
    handleSelectFlight(firstJet);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased font-sans">
      {/* 1. Main Private Jet Hero Section */}
      <HeroSection
        onBookNowClick={() => {
          setActiveView('results');
          const el = document.getElementById('search-card-anchor');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onDiscoverClick={() => {
          const el = document.getElementById('destinations');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavClick={(section) => {
          if (section === 'my trips' || section === 'trips') {
            setActiveView('my-trips');
            return;
          }
          if (section === 'start') {
            setActiveView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const el = document.getElementById(section);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Floating Search Card Widget */}
      <div id="search-card-anchor" className="px-4">
        <FlightSearchCard onSearch={handleSearch} initialParams={searchParams} />
      </div>

      {/* Floating AI Concierge Shortcut Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowAiModal(true)}
          className="px-5 py-3.5 rounded-full bg-[#202A36] text-white font-bold text-sm shadow-2xl hover:bg-[#1a2229] transition-all flex items-center gap-2 cursor-pointer border border-amber-400/30 group"
        >
          <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
          AI Travel Concierge
        </button>
      </div>

      {/* 2. Main Page Dynamic Views */}
      {activeView === 'results' && (
        <FlightResults
          flights={MOCK_FLIGHTS}
          searchParams={searchParams}
          onSelectFlight={handleSelectFlight}
        />
      )}

      {activeView === 'booking-flow' && selectedFlight && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Progress Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
            <button
              onClick={() => setActiveView('results')}
              className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              ← Back to Results
            </button>
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
              <span className={currentStep === 'seat' ? 'text-[#202A36] underline font-extrabold' : ''}>1. Seat Selection</span>
              <span>→</span>
              <span className={currentStep === 'passengers' ? 'text-[#202A36] underline font-extrabold' : ''}>2. Passenger Details</span>
              <span>→</span>
              <span className={currentStep === 'addons' ? 'text-[#202A36] underline font-extrabold' : ''}>3. VIP Add-ons</span>
              <span>→</span>
              <span className={currentStep === 'payment' ? 'text-[#202A36] underline font-extrabold' : ''}>4. Payment</span>
            </div>
          </div>

          {currentStep === 'seat' && (
            <SeatSelectionModal
              flight={selectedFlight}
              passengersCount={searchParams.passengers}
              onClose={() => setActiveView('results')}
              onConfirmSeats={handleConfirmSeats}
            />
          )}

          {currentStep === 'passengers' && (
            <PassengerDetailsForm
              passengersCount={searchParams.passengers}
              initialPassengers={passengers}
              onSubmitPassengers={handleSubmitPassengers}
              onBack={() => setCurrentStep('seat')}
            />
          )}

          {currentStep === 'addons' && (
            <AddonsSelection
              selectedAddons={selectedAddons}
              onToggleAddon={handleToggleAddon}
              onContinue={() => setCurrentStep('payment')}
              onBack={() => setCurrentStep('passengers')}
            />
          )}

          {currentStep === 'payment' && (
            <PaymentModal
              flight={selectedFlight}
              passengers={passengers}
              selectedSeats={selectedSeats}
              selectedAddons={selectedAddons}
              tripType={searchParams.tripType}
              promoCode={searchParams.promoCode}
              onBack={() => setCurrentStep('addons')}
              onPaymentSuccess={handlePaymentSuccess}
            />
          )}
        </div>
      )}

      {activeView === 'my-trips' && (
        <MyBookingsDashboard
          bookings={combinedBookings}
          onViewTicket={(b) => setActiveConfirmedBooking(b)}
          onNewBookingClick={() => {
            setActiveView('results');
            window.scrollTo({ top: 300, behavior: 'smooth' });
          }}
        />
      )}

      {/* Popular Destinations */}
      <PopularDestinations onSelectDestination={handleSelectDestination} />

      {/* Special Deals */}
      <SpecialDeals onSelectDeal={handleSelectDeal} />

      {/* Rates & Benefits */}
      <RatesAndBenefits />

      {/* FAQ Accordion */}
      <FaqSection />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-xl">
              <Plane className="w-5 h-5 text-amber-400 -rotate-45" /> SkyElite
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Premium, accessible private jet charters and luxury commercial aviation worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider">Fleet Tiers</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Gulfstream G650ER</li>
              <li>Bombardier Global 7500</li>
              <li>Cessna Citation X+</li>
              <li>Embraer Phenom 300</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white cursor-pointer">Start</button></li>
              <li><button onClick={() => setActiveView('my-trips')} className="hover:text-white cursor-pointer">My Bookings</button></li>
              <li><button onClick={() => setShowAiModal(true)} className="hover:text-white cursor-pointer">AI Concierge</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider">24/7 VIP Concierge</h4>
            <p className="text-slate-400 mb-2">Direct Terminal Ops: +1 (800) 555-SKY-ELITE</p>
            <p className="text-slate-400">concierge@skyelite.com</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-12 pt-6 border-t border-slate-800 text-center text-slate-500">
          © 2026 SkyElite Aviation Inc. All rights reserved. Registered FAA Part 135 air carriers.
        </div>
      </footer>

      {/* Confirmed Booking Ticket Modal */}
      {activeConfirmedBooking && (
        <BookingConfirmationModal
          booking={activeConfirmedBooking}
          onClose={() => setActiveConfirmedBooking(null)}
          onViewMyBookings={() => {
            setActiveConfirmedBooking(null);
            setActiveView('my-trips');
          }}
        />
      )}

      {/* AI Travel Concierge Modal */}
      {showAiModal && (
        <AiTravelAssistantModal
          onClose={() => setShowAiModal(false)}
        />
      )}
    </div>
  );
}
