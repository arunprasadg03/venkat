import React, { useRef } from 'react';
import { Booking } from '../types';
import { CheckCircle2, Download, Printer, Mail, Share2, Plane, Calendar, User, QrCode, ShieldCheck, Sparkles, X } from 'lucide-react';

interface BookingConfirmationModalProps {
  booking: Booking;
  onClose: () => void;
  onViewMyBookings?: () => void;
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  booking,
  onClose,
  onViewMyBookings
}) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleEmailTicket = () => {
    alert(`E-ticket and private jet itinerary sent to ${booking.passengers[0]?.email || 'your email'}.`);
  };

  const handleDownloadPass = () => {
    alert('Digital Boarding Pass saved to downloads!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full my-8 shadow-2xl border border-slate-100 overflow-hidden flex flex-col">
        {/* Top Success Banner */}
        <div className="bg-emerald-600 text-white p-6 sm:p-8 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 rounded-full bg-white text-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-lg">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-100 block mb-1">
            Booking Confirmed & Guaranteed
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Your Boarding Pass is Ready</h2>
          <p className="text-emerald-100 text-sm mt-1 max-w-md mx-auto">
            Booking Reference ID: <strong className="text-white underline">{booking.bookingId}</strong>
          </p>
        </div>

        {/* Printable Ticket Container */}
        <div ref={ticketRef} className="p-6 sm:p-8 space-y-6 bg-slate-50/50 print:p-0 print:bg-white">
          {/* Main Boarding Pass Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
            {/* Watermark / Brand Header */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#202A36] text-white flex items-center justify-center font-bold">
                  <Plane className="w-5 h-5 -rotate-45" />
                </div>
                <div>
                  <span className="text-xl font-bold text-slate-900 block">SkyElite Air Pass</span>
                  <span className="text-xs text-slate-400 font-medium">Ticket #: {booking.ticketNumber}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  ● {booking.status}
                </span>
              </div>
            </div>

            {/* Flight Route Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-slate-50 p-5 rounded-2xl border border-slate-100 text-center">
              <div>
                <span className="text-3xl font-black text-slate-900">{booking.flight.from.code}</span>
                <span className="text-xs font-semibold text-slate-500 block">{booking.flight.from.city}</span>
                <span className="text-xs text-slate-400 block">{booking.flight.departureTime}</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  {booking.flight.duration}
                </span>
                <div className="w-full h-0.5 bg-slate-300 relative flex items-center justify-center">
                  <Plane className="w-4 h-4 text-[#202A36] absolute bg-slate-50 px-1" />
                </div>
                <span className="text-[11px] font-bold text-emerald-600 mt-1">
                  {booking.flight.isPrivateJet ? 'Private Jet Charter' : 'Direct Scheduled'}
                </span>
              </div>

              <div>
                <span className="text-3xl font-black text-slate-900">{booking.flight.to.code}</span>
                <span className="text-xs font-semibold text-slate-500 block">{booking.flight.to.city}</span>
                <span className="text-xs text-slate-400 block">{booking.flight.arrivalTime}</span>
              </div>
            </div>

            {/* Passenger & Seat Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-400 font-bold uppercase block">Passenger</span>
                <span className="font-extrabold text-slate-900 text-sm">
                  {booking.passengers[0]?.firstName} {booking.passengers[0]?.lastName}
                </span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Departure Date</span>
                <span className="font-extrabold text-slate-900 text-sm">{booking.departureDate}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Seat Number(s)</span>
                <span className="font-extrabold text-slate-900 text-sm">
                  {booking.selectedSeats.map((s) => s.id).join(', ') || 'VIP Unassigned'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Aircraft Model</span>
                <span className="font-extrabold text-slate-900 text-sm">{booking.flight.aircraftType}</span>
              </div>
            </div>

            {/* QR Code SVG Section */}
            <div className="pt-6 border-t border-dashed border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase block">Boarding Pass Verification</span>
                <p className="text-xs text-slate-500 max-w-xs">
                  Scan this encrypted code at the private terminal FBO or airport gate for instant clearance.
                </p>
                <div className="text-xs font-bold text-[#202A36] pt-1">
                  Total Paid: ${booking.totalAmount.toLocaleString()}
                </div>
              </div>

              {/* Dynamic SVG QR Code */}
              <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col items-center">
                <svg className="w-28 h-28" viewBox="0 0 100 100" fill="currentColor">
                  {/* Decorative QR code pattern */}
                  <rect x="0" y="0" width="30" height="30" rx="4" fill="#202A36" />
                  <rect x="5" y="5" width="20" height="20" rx="2" fill="#ffffff" />
                  <rect x="10" y="10" width="10" height="10" rx="1" fill="#202A36" />

                  <rect x="70" y="0" width="30" height="30" rx="4" fill="#202A36" />
                  <rect x="75" y="5" width="20" height="20" rx="2" fill="#ffffff" />
                  <rect x="80" y="10" width="10" height="10" rx="1" fill="#202A36" />

                  <rect x="0" y="70" width="30" height="30" rx="4" fill="#202A36" />
                  <rect x="5" y="75" width="20" height="20" rx="2" fill="#ffffff" />
                  <rect x="10" y="80" width="10" height="10" rx="1" fill="#202A36" />

                  {/* Random QR bits */}
                  <rect x="40" y="10" width="10" height="10" fill="#202A36" />
                  <rect x="50" y="20" width="10" height="10" fill="#202A36" />
                  <rect x="35" y="35" width="15" height="15" fill="#202A36" stroke="#ffffff" strokeWidth="2" />
                  <rect x="60" y="40" width="10" height="20" fill="#202A36" />
                  <rect x="40" y="70" width="20" height="10" fill="#202A36" />
                  <rect x="70" y="70" width="15" height="15" fill="#202A36" />
                  <rect x="85" y="85" width="15" height="15" fill="#202A36" />
                </svg>
                <span className="text-[10px] font-mono text-slate-400 mt-1">{booking.bookingId}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="p-6 bg-slate-100/80 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPass}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold text-xs hover:bg-slate-50 transition-colors shadow-sm cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download Pass
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold text-xs hover:bg-slate-50 transition-colors shadow-sm cursor-pointer flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Print Ticket
            </button>
            <button
              onClick={handleEmailTicket}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold text-xs hover:bg-slate-50 transition-colors shadow-sm cursor-pointer flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" /> Email Ticket
            </button>
          </div>

          <div className="flex items-center gap-2">
            {onViewMyBookings && (
              <button
                onClick={onViewMyBookings}
                className="px-5 py-2.5 rounded-xl bg-[#202A36] text-white font-bold text-xs hover:bg-[#1a2229] transition-colors shadow-md cursor-pointer"
              >
                Go to My Bookings
              </button>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-800 font-bold text-xs hover:bg-slate-300 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
