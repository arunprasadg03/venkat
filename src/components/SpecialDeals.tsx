import React from 'react';
import { Deal } from '../types';
import { SPECIAL_DEALS } from '../data/mockData';
import { Tag, Sparkles, Clock, ArrowRight, Ticket } from 'lucide-react';

interface SpecialDealsProps {
  onSelectDeal: (deal: Deal) => void;
}

export const SpecialDeals: React.FC<SpecialDealsProps> = ({ onSelectDeal }) => {
  return (
    <section id="deals" className="bg-slate-900 text-white py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Empty Legs & Member Perks
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Special Flight Deals & Charter Offers
            </h2>
            <p className="text-slate-400 text-base max-w-xl mt-2">
              Save up to 40% on private jet repositioning flights and transatlantic first class seats.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECIAL_DEALS.map((deal) => (
            <div
              key={deal.id}
              className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-400/50 transition-all duration-300 shadow-xl group relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {deal.discountTag}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {deal.expiryDate}
                  </span>
                </div>

                <div className="h-40 rounded-2xl overflow-hidden relative">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {deal.title}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">{deal.description}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-700/80 flex items-center justify-between">
                <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-mono text-amber-300">
                  <Ticket className="w-3.5 h-3.5" />
                  {deal.code}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDeal(deal)}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  Apply & Book
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
