import React, { useState } from 'react';
import { Flight, Seat } from '../types';
import { GENERATE_SEATS } from '../data/mockData';
import { X, Check, Crown, Info, Sparkles, User, Armchair } from 'lucide-react';

interface SeatSelectionModalProps {
  flight: Flight;
  passengersCount: number;
  onClose: () => void;
  onConfirmSeats: (seats: Seat[]) => void;
}

export const SeatSelectionModal: React.FC<SeatSelectionModalProps> = ({
  flight,
  passengersCount,
  onClose,
  onConfirmSeats
}) => {
  const [seats, setSeats] = useState<Seat[]>(() => GENERATE_SEATS(flight.isPrivateJet));
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>(['1A']);

  const toggleSeat = (seat: Seat) => {
    if (seat.status === 'reserved') return;

    if (selectedSeatIds.includes(seat.id)) {
      setSelectedSeatIds(selectedSeatIds.filter((id) => id !== seat.id));
    } else {
      if (selectedSeatIds.length >= passengersCount) {
        // Replace first selected seat
        setSelectedSeatIds([...selectedSeatIds.slice(1), seat.id]);
      } else {
        setSelectedSeatIds([...selectedSeatIds, seat.id]);
      }
    }
  };

  const selectedSeatsObj = seats.filter((s) => selectedSeatIds.includes(s.id));
  const totalSeatFee = selectedSeatsObj.reduce((sum, s) => sum + s.price, 0);

  const handleConfirm = () => {
    if (selectedSeatsObj.length === 0) return;
    onConfirmSeats(selectedSeatsObj);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden my-auto">
        {/* Header */}
        <div className="p-6 bg-[#202A36] text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              <Crown className="w-4 h-4" /> Interactive Seat Map
            </div>
            <h3 className="text-xl font-bold">{flight.airline} • {flight.aircraftType}</h3>
            <p className="text-xs text-slate-300">
              Select {passengersCount} seat(s) for your flight from {flight.from.city} to {flight.to.city}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Seat Map Visual Container */}
          <div className="md:col-span-7 bg-slate-50 p-6 rounded-3xl border border-slate-200/80 flex flex-col items-center">
            {/* Cockpit Indicator */}
            <div className="w-32 h-10 bg-slate-200 text-slate-500 rounded-t-full flex items-center justify-center text-xs font-bold uppercase tracking-wider mb-8 border border-slate-300">
              ✈ Cockpit
            </div>

            {/* Seat Grid Layout */}
            <div className="space-y-4 w-full max-w-xs">
              {Array.from(new Set(seats.map((s) => s.row))).map((rowNum) => {
                const rowSeats = seats.filter((s) => s.row === rowNum);
                return (
                  <div key={rowNum} className="flex items-center justify-center gap-3">
                    <span className="text-xs font-bold text-slate-400 w-4 text-center">{rowNum}</span>
                    <div className="flex gap-2">
                      {rowSeats.slice(0, flight.isPrivateJet ? 2 : 3).map((seat) => {
                        const isSelected = selectedSeatIds.includes(seat.id);
                        const isReserved = seat.status === 'reserved';
                        return (
                          <button
                            key={seat.id}
                            disabled={isReserved}
                            onClick={() => toggleSeat(seat)}
                            className={`w-11 h-12 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer font-bold text-xs relative ${
                              isReserved
                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                                : isSelected
                                ? 'bg-[#202A36] text-white ring-2 ring-amber-400 shadow-md scale-105'
                                : seat.type === 'vip'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <Armchair className="w-4 h-4 mb-0.5" />
                            <span>{seat.id}</span>
                            {isSelected && (
                              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Aisle Spacer */}
                    <div className="w-6 text-center text-[10px] text-slate-300 font-bold uppercase">AISLE</div>

                    <div className="flex gap-2">
                      {rowSeats.slice(flight.isPrivateJet ? 2 : 3).map((seat) => {
                        const isSelected = selectedSeatIds.includes(seat.id);
                        const isReserved = seat.status === 'reserved';
                        return (
                          <button
                            key={seat.id}
                            disabled={isReserved}
                            onClick={() => toggleSeat(seat)}
                            className={`w-11 h-12 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer font-bold text-xs relative ${
                              isReserved
                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                                : isSelected
                                ? 'bg-[#202A36] text-white ring-2 ring-amber-400 shadow-md scale-105'
                                : seat.type === 'vip'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <Armchair className="w-4 h-4 mb-0.5" />
                            <span>{seat.id}</span>
                            {isSelected && (
                              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Seat Legend */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded bg-white border border-slate-300" /> Available
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded bg-[#202A36]" /> Selected
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded bg-amber-100 border border-amber-300" /> VIP / Executive
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded bg-slate-200" /> Reserved
              </div>
            </div>
          </div>

          {/* Seat Info & Selection Summary */}
          <div className="md:col-span-5 space-y-6 flex flex-col justify-between">
            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-3">Selected Seats Overview</h4>
              {selectedSeatsObj.length === 0 ? (
                <p className="text-slate-400 text-sm">Please tap a seat on the cabin map to select your spot.</p>
              ) : (
                <div className="space-y-3">
                  {selectedSeatsObj.map((seat) => (
                    <div key={seat.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-900 text-base block">Seat {seat.id} ({seat.type.toUpperCase()})</span>
                        <span className="text-xs text-slate-500 block">Legroom: {seat.legroom}</span>
                        <div className="flex gap-2 mt-1">
                          {seat.isWindow && <span className="bg-sky-100 text-sky-800 text-[10px] font-bold px-2 py-0.5 rounded">Window</span>}
                          {seat.isAisle && <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Aisle</span>}
                        </div>
                      </div>
                      <span className="text-slate-900 font-extrabold text-lg">+${seat.price}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Total Seat Surcharge & Proceed */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between text-slate-900 font-bold">
                <span>Seat Upgrade Total:</span>
                <span className="text-2xl font-extrabold">${totalSeatFee}</span>
              </div>

              <button
                type="button"
                disabled={selectedSeatsObj.length === 0}
                onClick={handleConfirm}
                className="w-full py-3.5 rounded-2xl bg-[#202A36] text-white font-bold text-base hover:bg-[#1a2229] disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors shadow-lg cursor-pointer"
              >
                Confirm Seats & Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
