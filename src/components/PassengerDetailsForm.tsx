import React, { useState } from 'react';
import { Passenger } from '../types';
import { User, Mail, Phone, ShieldCheck, Globe, Calendar, CreditCard } from 'lucide-react';

interface PassengerDetailsFormProps {
  passengersCount: number;
  initialPassengers?: Passenger[];
  onSubmitPassengers: (passengers: Passenger[]) => void;
  onBack: () => void;
}

export const PassengerDetailsForm: React.FC<PassengerDetailsFormProps> = ({
  passengersCount,
  initialPassengers,
  onSubmitPassengers,
  onBack
}) => {
  const [passengers, setPassengers] = useState<Passenger[]>(() => {
    if (initialPassengers && initialPassengers.length >= passengersCount) {
      return initialPassengers;
    }
    const list: Passenger[] = [];
    for (let i = 0; i < passengersCount; i++) {
      list.push({
        firstName: i === 0 ? 'Jonathan' : '',
        lastName: i === 0 ? 'Vane' : '',
        email: i === 0 ? 'jonathan.vane@skyelite.com' : '',
        mobile: i === 0 ? '+1 (555) 019-2834' : '',
        nationality: 'United States',
        passportNumber: i === 0 ? 'A92019384' : '',
        dateOfBirth: '1988-04-12',
        gender: 'Male',
        emergencyContact: '+1 (555) 902-1823'
      });
    }
    return list;
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (index: number, field: keyof Passenger, value: string) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    passengers.forEach((p, idx) => {
      if (!p.firstName.trim()) errs[`p_${idx}_firstName`] = 'First name is required';
      if (!p.lastName.trim()) errs[`p_${idx}_lastName`] = 'Last name is required';
      if (!p.email.trim() || !p.email.includes('@')) errs[`p_${idx}_email`] = 'Valid email is required';
      if (!p.mobile.trim()) errs[`p_${idx}_mobile`] = 'Mobile phone is required';
      if (!p.passportNumber.trim()) errs[`p_${idx}_passport`] = 'Passport or ID number is required';
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmitPassengers(passengers);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl my-8">
      <div className="mb-8 pb-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
            Passenger Details
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Guest Information ({passengersCount} Guest{passengersCount > 1 ? 's' : ''})
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Required for mandatory flight manifest and secure TSA / private terminal clearance.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {passengers.map((p, idx) => (
          <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-4">
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-[#202A36]" />
              Passenger {idx + 1} {idx === 0 && '(Primary Contact)'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* First Name */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">First Name *</label>
                <input
                  type="text"
                  value={p.firstName}
                  onChange={(e) => handleChange(idx, 'firstName', e.target.value)}
                  placeholder="e.g. Jonathan"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
                {errors[`p_${idx}_firstName`] && (
                  <span className="text-xs text-rose-500 font-medium mt-1 block">{errors[`p_${idx}_firstName`]}</span>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Last Name *</label>
                <input
                  type="text"
                  value={p.lastName}
                  onChange={(e) => handleChange(idx, 'lastName', e.target.value)}
                  placeholder="e.g. Vane"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
                {errors[`p_${idx}_lastName`] && (
                  <span className="text-xs text-rose-500 font-medium mt-1 block">{errors[`p_${idx}_lastName`]}</span>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Email Address *</label>
                <input
                  type="email"
                  value={p.email}
                  onChange={(e) => handleChange(idx, 'email', e.target.value)}
                  placeholder="e.g. jonathan@example.com"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
                {errors[`p_${idx}_email`] && (
                  <span className="text-xs text-rose-500 font-medium mt-1 block">{errors[`p_${idx}_email`]}</span>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  value={p.mobile}
                  onChange={(e) => handleChange(idx, 'mobile', e.target.value)}
                  placeholder="e.g. +1 (555) 019-2834"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
                {errors[`p_${idx}_mobile`] && (
                  <span className="text-xs text-rose-500 font-medium mt-1 block">{errors[`p_${idx}_mobile`]}</span>
                )}
              </div>

              {/* Passport */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Passport / ID Number *</label>
                <input
                  type="text"
                  value={p.passportNumber}
                  onChange={(e) => handleChange(idx, 'passportNumber', e.target.value)}
                  placeholder="e.g. A92019384"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
                {errors[`p_${idx}_passport`] && (
                  <span className="text-xs text-rose-500 font-medium mt-1 block">{errors[`p_${idx}_passport`]}</span>
                )}
              </div>

              {/* Nationality */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Nationality</label>
                <input
                  type="text"
                  value={p.nationality}
                  onChange={(e) => handleChange(idx, 'nationality', e.target.value)}
                  placeholder="e.g. United States"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
              </div>

              {/* DOB */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={p.dateOfBirth}
                  onChange={(e) => handleChange(idx, 'dateOfBirth', e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
              </div>

              {/* Emergency Contact */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Emergency Contact Phone</label>
                <input
                  type="tel"
                  value={p.emergencyContact}
                  onChange={(e) => handleChange(idx, 'emergencyContact', e.target.value)}
                  placeholder="e.g. +1 (555) 902-1823"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#202A36] focus:outline-none"
                />
              </div>
            </div>
          </div>
        ))}

        {/* Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition-colors cursor-pointer"
          >
            ← Back to Seat Map
          </button>
          <button
            type="submit"
            className="px-8 py-3.5 rounded-2xl bg-[#202A36] text-white font-bold text-base hover:bg-[#1a2229] transition-colors shadow-lg cursor-pointer"
          >
            Continue to Add-ons →
          </button>
        </div>
      </form>
    </div>
  );
};
