import React, { useState } from 'react';
import { AddonOption } from '../types';
import { ADDON_OPTIONS } from '../data/mockData';
import { Luggage, Car, Utensils, Wifi, ShieldCheck, Crown, Check, Plus } from 'lucide-react';

interface AddonsSelectionProps {
  selectedAddons: AddonOption[];
  onToggleAddon: (addon: AddonOption) => void;
  onContinue: () => void;
  onBack: () => void;
}

export const AddonsSelection: React.FC<AddonsSelectionProps> = ({
  selectedAddons,
  onToggleAddon,
  onContinue,
  onBack
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Luggage': return <Luggage className="w-6 h-6 text-[#202A36]" />;
      case 'Car': return <Car className="w-6 h-6 text-[#202A36]" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-[#202A36]" />;
      case 'Wifi': return <Wifi className="w-6 h-6 text-[#202A36]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#202A36]" />;
      case 'Crown': return <Crown className="w-6 h-6 text-[#202A36]" />;
      default: return <Plus className="w-6 h-6 text-[#202A36]" />;
    }
  };

  const totalAddonsPrice = selectedAddons.reduce((sum, a) => sum + a.price, 0);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl my-8">
      <div className="mb-8 pb-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#202A36] bg-slate-100 px-3 py-1 rounded-full">
            VIP Services & Add-ons
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Tailor Your Flight Experience
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Choose bespoke amenities, private transfers, and premier coverage for an effortless journey.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ADDON_OPTIONS.map((addon) => {
          const isSelected = selectedAddons.some((a) => a.id === addon.id);
          return (
            <div
              key={addon.id}
              onClick={() => onToggleAddon(addon)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                isSelected
                  ? 'border-[#202A36] bg-slate-50/80 ring-2 ring-[#202A36]/10 shadow-md'
                  : 'border-slate-200/80 hover:border-slate-300 bg-white hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-100 rounded-2xl">
                  {getIcon(addon.iconName)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{addon.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{addon.description}</p>
                  <span className="text-sm font-extrabold text-[#202A36] mt-2 block">
                    +${addon.price}
                  </span>
                </div>
              </div>

              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  isSelected ? 'bg-[#202A36] text-white' : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-slate-900 font-bold text-base">
          Add-ons Subtotal: <span className="text-2xl font-extrabold text-[#202A36] ml-2">${totalAddonsPrice}</span>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition-colors cursor-pointer"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#202A36] text-white font-bold text-base hover:bg-[#1a2229] transition-colors shadow-lg cursor-pointer"
          >
            Proceed to Payment →
          </button>
        </div>
      </div>
    </div>
  );
};
