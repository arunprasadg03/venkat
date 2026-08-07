import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How far in advance do I need to book a private jet flight?',
      a: 'Through SkyElite, private jets can be ready for wheels-up in as little as 3 to 4 hours. However, booking 24 to 48 hours in advance provides the widest selection of tail numbers and optimal empty leg rates.'
    },
    {
      q: 'What is the baggage allowance on private charters?',
      a: 'Unlike commercial airlines with strict weight limits, private jets offer flexible luggage holds. You can bring oversized suitcases, golf clubs, and ski equipment. Aircraft capacity varies by model (e.g. Gulfstream G650 holds up to 20 large bags).'
    },
    {
      q: 'Can I bring my pets into the cabin?',
      a: 'Yes, 100% of SkyElite private jet charters are pet-friendly. Your pets travel right next to you in the main cabin without crates or stress.'
    },
    {
      q: 'How does pricing work compared to commercial first class?',
      a: 'Commercial first class is priced per seat, whereas private jet charters are priced per aircraft flight hour regardless of how many guests fly with you. For groups of 4 to 12 passengers, chartering can often be comparable in price with far greater speed and privacy.'
    },
    {
      q: 'What airports and terminals do private jets use?',
      a: 'Private jets use Fixed Base Operators (FBOs) at dedicated executive airports (e.g. Teterboro in NY, Le Bourget in Paris, Farnborough in London) as well as commercial international airports, avoiding main public security lines.'
    }
  ];

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-8 py-20 border-t border-slate-200/80">
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-[#202A36] bg-slate-100 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-amber-500" /> Frequently Asked Questions
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900">Got Questions? We Have Answers.</h2>
        <p className="text-slate-500 text-sm mt-1">Everything you need to know about flying private with SkyElite.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-6 text-left font-bold text-slate-900 text-base sm:text-lg flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#202A36]' : ''}`} />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
