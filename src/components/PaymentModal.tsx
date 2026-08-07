import React, { useState } from 'react';
import { Flight, Passenger, Seat, AddonOption, TripType } from '../types';
import { CreditCard, ShieldCheck, Lock, CheckCircle2, Ticket, Sparkles, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  flight: Flight;
  passengers: Passenger[];
  selectedSeats: Seat[];
  selectedAddons: AddonOption[];
  tripType: TripType;
  promoCode?: string;
  onBack: () => void;
  onPaymentSuccess: (paymentInfo: { method: string; totalAmount: number; discount: number }) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  flight,
  passengers,
  selectedSeats,
  selectedAddons,
  tripType,
  promoCode: initialPromo = '',
  onBack,
  onPaymentSuccess
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google' | 'paypal' | 'wire'>('card');
  const [cardNumber, setCardNumber] = useState<string>('4242 •••• •••• 8812');
  const [cardExpiry, setCardExpiry] = useState<string>('08/29');
  const [cardCvc, setCardCvc] = useState<string>('888');
  const [cardName, setCardName] = useState<string>(passengers[0]?.firstName ? `${passengers[0].firstName} ${passengers[0].lastName}` : 'Jonathan Vane');
  const [inputPromo, setInputPromo] = useState<string>(initialPromo);
  const [appliedDiscount, setAppliedDiscount] = useState<number>(initialPromo.toUpperCase() === 'SKYEMPTY40' ? 0.4 : 0);
  const [promoMessage, setPromoMessage] = useState<string>(initialPromo.toUpperCase() === 'SKYEMPTY40' ? '40% Empty Leg Promo Applied!' : '');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Calculations
  const passengersCount = passengers.length;
  const baseFlightTotal = flight.price * passengersCount;
  const seatsTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const subtotal = baseFlightTotal + seatsTotal + addonsTotal;
  const discountAmount = Math.round(subtotal * appliedDiscount);
  const taxAmount = Math.round((subtotal - discountAmount) * 0.08); // 8% tax
  const finalTotal = subtotal - discountAmount + taxAmount;

  const handleApplyPromo = () => {
    const code = inputPromo.trim().toUpperCase();
    if (code === 'SKYEMPTY40') {
      setAppliedDiscount(0.4);
      setPromoMessage('✨ 40% Empty Leg Discount Applied!');
    } else if (code === 'SKY20OFF') {
      setAppliedDiscount(0.2);
      setPromoMessage('✨ 20% Discount Code Applied!');
    } else {
      setAppliedDiscount(0);
      setPromoMessage('Invalid promo code');
    }
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess({
        method: paymentMethod === 'card' ? `Credit Card (**** ${cardNumber.slice(-4)})` : paymentMethod.toUpperCase(),
        totalAmount: finalTotal,
        discount: discountAmount
      });
    }, 1800);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-2xl my-8">
      <div className="mb-8 pb-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1 w-fit mb-2">
            <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted Checkout
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Confirm & Pay
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Review your trip itinerary, total fare breakdown, and submit secure payment.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Payment Form Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Method Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'card', name: 'Credit Card', icon: '💳' },
                { id: 'apple', name: 'Apple Pay', icon: '🍎' },
                { id: 'google', name: 'Google Pay', icon: '🌐' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer text-xs font-bold ${
                    paymentMethod === m.id
                      ? 'border-[#202A36] bg-[#202A36] text-white shadow-md'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-base block mb-1">{m.icon}</span>
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          {/* Card Form */}
          {paymentMethod === 'card' && (
            <form onSubmit={handlePay} className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Cardholder Name</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Expiry Date</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">CVC / CVV</label>
                  <input
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    placeholder="123"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                    required
                  />
                </div>
              </div>
            </form>
          )}

          {/* Promo Code Input */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <label className="text-xs font-bold text-slate-600 block">Have a Promo or Voucher Code?</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter promo code"
                value={inputPromo}
                onChange={(e) => setInputPromo(e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {promoMessage && (
              <span className={`text-xs font-bold block ${appliedDiscount > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                {promoMessage}
              </span>
            )}
          </div>
        </div>

        {/* Order Summary Column */}
        <div className="lg:col-span-5 bg-slate-50 p-6 rounded-3xl border border-slate-200/80 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-200">
              Trip Fare Summary
            </h3>

            {/* Flight info */}
            <div className="text-xs text-slate-600 space-y-1">
              <div className="flex justify-between font-bold text-slate-900 text-sm">
                <span>{flight.airline}</span>
                <span>${flight.price} x {passengersCount}</span>
              </div>
              <div>{flight.from.city} ({flight.from.code}) → {flight.to.city} ({flight.to.code})</div>
              <div>Aircraft: {flight.aircraftType}</div>
            </div>

            {/* Price breakdown list */}
            <div className="space-y-2 pt-3 border-t border-slate-200 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Base Airfare ({passengersCount} Guest{passengersCount > 1 ? 's' : ''}):</span>
                <span className="font-semibold text-slate-900">${baseFlightTotal}</span>
              </div>

              {selectedSeats.length > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Selected Seats Upgrade:</span>
                  <span className="font-semibold text-slate-900">${seatsTotal}</span>
                </div>
              )}

              {selectedAddons.length > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>VIP Services & Addons ({selectedAddons.length}):</span>
                  <span className="font-semibold text-slate-900">${addonsTotal}</span>
                </div>
              )}

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Promo Discount:</span>
                  <span>-${discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Airport Taxes & Service Fees:</span>
                <span className="font-semibold text-slate-900">${taxAmount}</span>
              </div>
            </div>

            {/* Grand Total */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-slate-900">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase block">Total Due Now</span>
                <span className="text-xs text-emerald-600 font-bold">Includes instant booking confirmation</span>
              </div>
              <span className="text-3xl font-extrabold text-[#202A36]">${finalTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-6 space-y-3">
            <button
              type="button"
              disabled={isProcessing}
              onClick={handlePay}
              className="w-full py-4 rounded-2xl bg-[#202A36] text-white font-bold text-base hover:bg-[#1a2229] transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Securing Runway Authorization...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  Pay ${finalTotal.toLocaleString()} & Issue Ticket
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onBack}
              disabled={isProcessing}
              className="w-full py-2.5 text-center text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              ← Back to Add-ons
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
