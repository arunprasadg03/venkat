import React, { useState, useMemo } from 'react';
import { Flight, SearchParams } from '../types';
import { Plane, Filter, Clock, ArrowUpDown, ShieldCheck, Wifi, Luggage, Sparkles, CheckCircle2, ChevronDown, Info } from 'lucide-react';

interface FlightResultsProps {
  flights: Flight[];
  searchParams: SearchParams;
  onSelectFlight: (flight: Flight) => void;
}

export const FlightResults: React.FC<FlightResultsProps> = ({
  flights,
  searchParams,
  onSelectFlight
}) => {
  const [sortBy, setSortBy] = useState<'cheapest' | 'fastest' | 'rating' | 'luxury'>('luxury');
  const [filterStops, setFilterStops] = useState<number | 'all'>('all');
  const [onlyPrivateJets, setOnlyPrivateJets] = useState<boolean>(searchParams.cabinClass === 'private-jet');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [expandedFlightId, setExpandedFlightId] = useState<string | null>(null);

  // Filtered & Sorted Flights
  const filteredFlights = useMemo(() => {
    return flights
      .filter((f) => {
        if (onlyPrivateJets && !f.isPrivateJet) return false;
        if (filterStops !== 'all' && f.stops !== filterStops) return false;
        if (f.price > maxPrice) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'cheapest') return a.price - b.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'luxury') return (b.isPrivateJet ? 1 : 0) - (a.isPrivateJet ? 1 : 0) || b.price - a.price;
        // fastest
        return parseInt(a.duration) - parseInt(b.duration);
      });
  }, [flights, sortBy, filterStops, onlyPrivateJets, maxPrice]);

  return (
    <div id="flights-section" className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Header & Route Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#202A36] bg-slate-100 px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Flight Search Results
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {searchParams.from.city} ({searchParams.from.code}) to {searchParams.to.city} ({searchParams.to.code})
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Showing {filteredFlights.length} available aircraft for {searchParams.passengers} passenger(s) on {searchParams.departureDate}
          </p>
        </div>

        {/* Sorting Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setSortBy('luxury')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              sortBy === 'luxury' ? 'bg-[#202A36] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ✨ Luxury & Charter
          </button>
          <button
            onClick={() => setSortBy('cheapest')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              sortBy === 'cheapest' ? 'bg-[#202A36] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cheapest
          </button>
          <button
            onClick={() => setSortBy('fastest')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              sortBy === 'fastest' ? 'bg-[#202A36] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Fastest
          </button>
          <button
            onClick={() => setSortBy('rating')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              sortBy === 'rating' ? 'bg-[#202A36] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Top Rated
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-3 space-y-6 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm h-fit">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-600" /> Filter Options
            </h3>
            <button
              onClick={() => {
                setOnlyPrivateJets(false);
                setFilterStops('all');
                setMaxPrice(10000);
              }}
              className="text-xs font-semibold text-[#202A36] hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Private Jet Toggle */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-sm font-bold text-slate-800 block">Private Jet Charters Only</span>
              <span className="text-xs text-slate-500 block">Direct runway VIP access</span>
            </div>
            <input
              type="checkbox"
              checked={onlyPrivateJets}
              onChange={(e) => setOnlyPrivateJets(e.target.checked)}
              className="w-5 h-5 accent-[#202A36] rounded cursor-pointer"
            />
          </div>

          {/* Stops Filter */}
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
              Stops
            </label>
            <div className="space-y-2">
              {[
                { label: 'All Flights', value: 'all' },
                { label: 'Non-stop Only (0 stops)', value: 0 },
                { label: '1 Stop', value: 1 }
              ].map((item) => (
                <label key={item.label} className="flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer hover:text-slate-900">
                  <input
                    type="radio"
                    name="stops"
                    checked={filterStops === item.value}
                    onChange={() => setFilterStops(item.value as number | 'all')}
                    className="accent-[#202A36]"
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Max Price / Person
              </label>
              <span className="text-sm font-bold text-slate-900">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="250"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#202A36] cursor-pointer"
            />
          </div>

          {/* Guarantees Box */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2 font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> SkyElite Guarantee
            </div>
            <p>100% verified tail numbers, certified air operators, and instant flight authorization.</p>
          </div>
        </div>

        {/* Flight Cards List */}
        <div className="lg:col-span-9 space-y-4">
          {filteredFlights.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <Plane className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">No Flights Found</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                Try adjusting your filter preferences or price cap to see additional private jet and commercial flight options.
              </p>
              <button
                onClick={() => {
                  setOnlyPrivateJets(false);
                  setMaxPrice(10000);
                  setFilterStops('all');
                }}
                className="px-6 py-2.5 rounded-xl bg-[#202A36] text-white font-medium text-sm hover:bg-[#1a2229] transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            filteredFlights.map((flight) => (
              <div
                key={flight.id}
                className={`bg-white rounded-3xl border transition-all duration-200 overflow-hidden ${
                  flight.isPrivateJet
                    ? 'border-amber-200 shadow-md hover:shadow-xl ring-1 ring-amber-100'
                    : 'border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Private Jet Badge */}
                {flight.isPrivateJet && (
                  <div className="bg-gradient-to-r from-[#202A36] to-slate-800 text-amber-300 text-xs font-bold px-6 py-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> PRIVATE JET CHARTER • GUARANTEED VIP TERMINAL
                    </span>
                    <span className="text-slate-300 font-normal">Rating: ★ {flight.rating} ({flight.reviewsCount} reviews)</span>
                  </div>
                )}

                <div className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Airline Info */}
                    <div className="md:col-span-3 flex items-center gap-4">
                      <img
                        src={flight.airlineLogo}
                        alt={flight.airline}
                        className="w-12 h-12 rounded-2xl object-cover border border-slate-100 shadow-sm"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">{flight.airline}</h4>
                        <span className="text-xs font-semibold text-slate-500 block">
                          {flight.aircraftType} • {flight.flightNumber}
                        </span>
                      </div>
                    </div>

                    {/* Departure & Arrival Times */}
                    <div className="md:col-span-5 flex items-center justify-between px-2">
                      <div className="text-left">
                        <span className="text-2xl font-bold text-slate-900 block">{flight.departureTime}</span>
                        <span className="text-xs font-bold text-slate-600 uppercase block">{flight.from.code}</span>
                        <span className="text-xs text-slate-400 block">{flight.from.city}</span>
                      </div>

                      <div className="flex-1 px-4 text-center">
                        <span className="text-xs font-semibold text-slate-500 flex items-center justify-center gap-1 mb-1">
                          <Clock className="w-3 h-3" /> {flight.duration}
                        </span>
                        <div className="relative flex items-center justify-center">
                          <div className="w-full h-0.5 bg-slate-200" />
                          <div className="absolute bg-white px-2">
                            <Plane className="w-4 h-4 text-[#202A36]" />
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-600 block mt-1">
                          {flight.stops === 0 ? 'Direct Non-stop' : `${flight.stops} Stop`}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-2xl font-bold text-slate-900 block">{flight.arrivalTime}</span>
                        <span className="text-xs font-bold text-slate-600 uppercase block">{flight.to.code}</span>
                        <span className="text-xs text-slate-400 block">{flight.to.city}</span>
                      </div>
                    </div>

                    {/* Price & Select CTA */}
                    <div className="md:col-span-4 flex flex-col items-end justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                      <div className="text-right mb-3">
                        <span className="text-xs text-slate-400 block">Price per guest</span>
                        <div className="flex items-baseline justify-end gap-1">
                          <span className="text-3xl font-extrabold text-[#202A36]">
                            ${flight.price.toLocaleString()}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 block">{flight.baggageAllowance}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectFlight(flight)}
                        className={`w-full py-3 px-6 rounded-2xl font-bold text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 ${
                          flight.isPrivateJet
                            ? 'bg-[#202A36] text-white hover:bg-[#1a2229] shadow-slate-900/10'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        Select & Choose Seat
                      </button>
                    </div>
                  </div>

                  {/* Amenities Tags */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                    <div className="flex flex-wrap items-center gap-2">
                      {flight.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-medium flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setExpandedFlightId(expandedFlightId === flight.id ? null : flight.id)}
                      className="text-xs font-bold text-[#202A36] flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      {expandedFlightId === flight.id ? 'Hide Details' : 'Flight Details'}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedFlightId === flight.id ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {/* Expandable Flight Specs */}
                  {expandedFlightId === flight.id && (
                    <div className="mt-4 p-4 bg-slate-50 rounded-2xl text-xs space-y-2 border border-slate-200/80">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <span className="font-bold text-slate-400 block">Aircraft Model</span>
                          <span className="font-semibold text-slate-800">{flight.aircraftType}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-400 block">Refund Policy</span>
                          <span className="font-semibold text-slate-800">{flight.refundPolicy}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-400 block">Baggage Capacity</span>
                          <span className="font-semibold text-slate-800">{flight.baggageAllowance}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-400 block">Available Seats</span>
                          <span className="font-semibold text-slate-800">{flight.availableSeats} Remaining</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
