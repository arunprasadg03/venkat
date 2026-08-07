import React, { useState } from 'react';
import { Search, Calendar, Users, PlaneTakeoff, PlaneLanding, Crown, Ticket, ArrowRightLeft, Sparkles } from 'lucide-react';
import { SearchParams, TripType, CabinClass, Airport } from '../types';
import { SAMPLE_AIRPORTS } from '../data/mockData';

interface FlightSearchCardProps {
  onSearch: (params: SearchParams) => void;
  initialParams?: Partial<SearchParams>;
}

export const FlightSearchCard: React.FC<FlightSearchCardProps> = ({ onSearch, initialParams }) => {
  const [tripType, setTripType] = useState<TripType>(initialParams?.tripType || 'one-way');
  const [fromAirport, setFromAirport] = useState<Airport>(initialParams?.from || SAMPLE_AIRPORTS[1]); // Teterboro / TEB
  const [toAirport, setToAirport] = useState<Airport>(initialParams?.to || SAMPLE_AIRPORTS[3]); // Farnborough / FAB
  const [departureDate, setDepartureDate] = useState<string>(initialParams?.departureDate || '2026-08-15');
  const [returnDate, setReturnDate] = useState<string>(initialParams?.returnDate || '2026-08-22');
  const [passengers, setPassengers] = useState<number>(initialParams?.passengers || 2);
  const [cabinClass, setCabinClass] = useState<CabinClass>(initialParams?.cabinClass || 'private-jet');
  const [promoCode, setPromoCode] = useState<string>(initialParams?.promoCode || '');

  const swapAirports = () => {
    const temp = fromAirport;
    setFromAirport(toAirport);
    setToAirport(temp);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      tripType,
      from: fromAirport,
      to: toAirport,
      departureDate,
      returnDate: tripType === 'round-trip' ? returnDate : '',
      passengers,
      cabinClass,
      promoCode
    });
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-900/10 max-w-6xl mx-auto -mt-24 sm:-mt-32 relative z-30 transition-all">
      <form onSubmit={handleSearchSubmit} className="space-y-6">
        {/* Top Controls: Trip Type & Cabin Selection */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          {/* Trip Type Tabs */}
          <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-full text-sm font-medium">
            {(['one-way', 'round-trip', 'multi-city'] as TripType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTripType(type)}
                className={`px-4 py-1.5 rounded-full capitalize transition-all cursor-pointer ${
                  tripType === type
                    ? 'bg-[#202A36] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {type.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Cabin Class Selection */}
          <div className="flex items-center gap-2">
            <label htmlFor="cabin-class-select" className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Crown className="w-3.5 h-3.5 text-amber-500" />
              Class:
            </label>
            <select
              id="cabin-class-select"
              aria-label="Cabin Class"
              value={cabinClass}
              onChange={(e) => setCabinClass(e.target.value as CabinClass)}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#202A36] cursor-pointer"
            >
              <option value="private-jet">✨ Private Jet Charter</option>
              <option value="first">First Class</option>
              <option value="business">Business Class</option>
              <option value="premium-economy">Premium Economy</option>
              <option value="economy">Economy</option>
            </select>
          </div>
        </div>

        {/* Search Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* From Airport */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 transition-colors p-3.5 rounded-2xl border border-slate-200/80 relative">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <PlaneTakeoff className="w-3.5 h-3.5 text-slate-600" /> From
            </span>
            <select
              value={fromAirport.code}
              onChange={(e) => {
                const selected = SAMPLE_AIRPORTS.find((a) => a.code === e.target.value);
                if (selected) setFromAirport(selected);
              }}
              className="w-full bg-transparent text-slate-900 font-semibold text-base focus:outline-none cursor-pointer"
            >
              {SAMPLE_AIRPORTS.map((apt) => (
                <option key={apt.code} value={apt.code}>
                  {apt.city} ({apt.code}) - {apt.name}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center -my-2 md:my-0">
            <button
              type="button"
              onClick={swapAirports}
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-transform hover:rotate-180 border border-slate-200 shadow-sm cursor-pointer"
              title="Swap From and To"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* To Airport */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 transition-colors p-3.5 rounded-2xl border border-slate-200/80">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <PlaneLanding className="w-3.5 h-3.5 text-slate-600" /> To
            </span>
            <select
              value={toAirport.code}
              onChange={(e) => {
                const selected = SAMPLE_AIRPORTS.find((a) => a.code === e.target.value);
                if (selected) setToAirport(selected);
              }}
              className="w-full bg-transparent text-slate-900 font-semibold text-base focus:outline-none cursor-pointer"
            >
              {SAMPLE_AIRPORTS.map((apt) => (
                <option key={apt.code} value={apt.code}>
                  {apt.city} ({apt.code}) - {apt.name}
                </option>
              ))}
            </select>
          </div>

          {/* Departure & Return Dates */}
          <div className={`${tripType === 'round-trip' ? 'md:col-span-3' : 'md:col-span-2'} grid grid-cols-1 ${tripType === 'round-trip' ? 'grid-cols-2 gap-2' : ''}`}>
            <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors p-3.5 rounded-2xl border border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-slate-600" /> Depart
              </span>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full bg-transparent text-slate-900 font-semibold text-sm focus:outline-none cursor-pointer"
              />
            </div>

            {tripType === 'round-trip' && (
              <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors p-3.5 rounded-2xl border border-slate-200/80">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-600" /> Return
                </span>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-transparent text-slate-900 font-semibold text-sm focus:outline-none cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Passengers */}
          <div className={`${tripType === 'round-trip' ? 'md:col-span-2' : 'md:col-span-3'} bg-slate-50 hover:bg-slate-100/80 transition-colors p-3.5 rounded-2xl border border-slate-200/80`}>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <Users className="w-3.5 h-3.5 text-slate-600" /> Passengers
            </span>
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPassengers(Math.max(1, passengers - 1))}
                className="w-6 h-6 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <span className="text-slate-900 font-bold text-base px-2">
                {passengers} {passengers === 1 ? 'Guest' : 'Guests'}
              </span>
              <button
                type="button"
                onClick={() => setPassengers(Math.min(16, passengers + 1))}
                className="w-6 h-6 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Promo Code & Search CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          {/* Promo code field */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 w-full sm:w-auto">
            <Ticket className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Promo code (e.g. SKYEMPTY40)"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="bg-transparent text-slate-800 text-sm font-medium focus:outline-none w-full sm:w-48 placeholder-slate-400"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#202A36] hover:bg-[#1a2229] text-white font-semibold text-base shadow-xl shadow-slate-900/20 hover:shadow-2xl transition-all cursor-pointer flex items-center justify-center gap-2 group"
          >
            <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Search Available Flights
          </button>
        </div>
      </form>
    </div>
  );
};
