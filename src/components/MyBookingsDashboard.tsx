import React, { useState } from 'react';
import { Booking } from '../types';
import { Plane, Calendar, QrCode, Download, Clock, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';

interface MyBookingsDashboardProps {
  bookings: Booking[];
  onViewTicket: (booking: Booking) => void;
  onNewBookingClick: () => void;
}

export const MyBookingsDashboard: React.FC<MyBookingsDashboardProps> = ({
  bookings,
  onViewTicket,
  onNewBookingClick
}) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === 'upcoming') return b.status === 'Confirmed';
    if (activeTab === 'completed') return b.status === 'Completed';
    return b.status === 'Cancelled';
  });

  return (
    <div id="my-trips" className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Passenger Portal
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">My Jet & Flight Bookings</h2>
          <p className="text-slate-500 text-sm mt-1">Manage your active flight itineraries, digital passes, and flight status.</p>
        </div>

        <button
          onClick={onNewBookingClick}
          className="px-6 py-3 rounded-2xl bg-[#202A36] hover:bg-[#1a2229] text-white font-bold text-sm transition-colors shadow-md cursor-pointer flex items-center gap-2 self-start sm:self-auto"
        >
          <Plane className="w-4 h-4 -rotate-45" /> Book New Charter
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 mb-8 pb-1">
        {(['upcoming', 'completed', 'cancelled'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 font-bold text-sm capitalize transition-all cursor-pointer border-b-2 -mb-1 ${
              activeTab === tab
                ? 'border-[#202A36] text-[#202A36]'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            {tab} Trips ({bookings.filter((b) => (tab === 'upcoming' ? b.status === 'Confirmed' : tab === 'completed' ? b.status === 'Completed' : b.status === 'Cancelled')).length})
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
          <Plane className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">No {activeTab} bookings found</h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
            You do not have any {activeTab} flights scheduled at this time.
          </p>
          <button
            onClick={onNewBookingClick}
            className="px-6 py-2.5 rounded-xl bg-[#202A36] text-white font-bold text-xs hover:bg-[#1a2229] transition-colors cursor-pointer"
          >
            Book A Private Jet
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => (
            <div
              key={b.bookingId}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    ● {b.status}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">Ref: {b.bookingId}</span>
                  <span className="text-xs font-semibold text-slate-500">Date: {b.departureDate}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-2xl font-black text-slate-900">{b.flight.from.code}</span>
                    <span className="text-xs text-slate-400 block">{b.flight.from.city}</span>
                  </div>
                  <div className="text-slate-300 font-bold">→</div>
                  <div>
                    <span className="text-2xl font-black text-slate-900">{b.flight.to.code}</span>
                    <span className="text-xs text-slate-400 block">{b.flight.to.city}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-600 flex flex-wrap items-center gap-4">
                  <span>✈ {b.flight.airline} ({b.flight.aircraftType})</span>
                  <span>👤 {b.passengers[0]?.firstName} {b.passengers[0]?.lastName}</span>
                  <span>💺 Seat(s): {b.selectedSeats.map((s) => s.id).join(', ')}</span>
                </div>
              </div>

              <div className="flex flex-col items-end justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 space-y-3 w-full md:w-auto">
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total Fare</span>
                  <span className="text-2xl font-extrabold text-[#202A36]">${b.totalAmount.toLocaleString()}</span>
                </div>

                <button
                  onClick={() => onViewTicket(b)}
                  className="w-full md:w-auto px-6 py-2.5 rounded-xl bg-[#202A36] text-white font-bold text-xs hover:bg-[#1a2229] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <QrCode className="w-4 h-4" /> View Boarding Pass
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
