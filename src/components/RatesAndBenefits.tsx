import React from 'react';
import { ShieldCheck, Award, Clock, DollarSign, Plane, Sparkles, Check } from 'lucide-react';

export const RatesAndBenefits: React.FC = () => {
  return (
    <section id="rates" className="max-w-7xl mx-auto px-4 sm:px-8 py-20 border-t border-slate-200/80">
      {/* Rates & Fleet Section */}
      <div id="story" className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#202A36] bg-slate-100 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
            <DollarSign className="w-3.5 h-3.5 text-amber-500" /> Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Private Jet Rates & Fleet Tiers
          </h2>
          <p className="text-slate-500 text-base mt-2">
            No hidden positioning fees. Fixed hourly jet card rates and instant flight charter quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              tier: 'Light Jets',
              model: 'Cessna Citation CJ4 / Phenom 300',
              passengers: 'Up to 7 Guests',
              range: '2,100 nautical miles',
              rate: '$3,800',
              unit: '/ flight hour',
              features: ['Regional non-stops', 'Short runway access', 'Free Wi-Fi']
            },
            {
              tier: 'Midsize Jets',
              model: 'Hawker 900XP / Citation Sovereign',
              passengers: 'Up to 9 Guests',
              range: '3,200 nautical miles',
              rate: '$5,200',
              unit: '/ flight hour',
              features: ['Stand-up cabin headroom', 'Enclosed lavatory', 'Hot catering']
            },
            {
              tier: 'Super-Mid Jets',
              model: 'Challenger 350 / Gulfstream G280',
              passengers: 'Up to 10 Guests',
              range: '3,800 nautical miles',
              rate: '$6,900',
              unit: '/ flight hour',
              features: ['Transcontinental non-stop', 'Full galley kitchen', 'In-flight flight attendant']
            },
            {
              tier: 'Heavy Ultra-Long',
              model: 'Gulfstream G650ER / Global 7500',
              passengers: 'Up to 16 Guests',
              range: '7,500 nautical miles',
              rate: '$9,500',
              unit: '/ flight hour',
              features: ['Master bedroom suite', 'Shower facility', 'Intercontinental range']
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block">{item.tier}</span>
                <h3 className="text-xl font-bold text-slate-900">{item.model}</h3>
                <div className="text-2xl font-black text-[#202A36]">
                  {item.rate} <span className="text-xs font-normal text-slate-500">{item.unit}</span>
                </div>
                <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <div>👥 {item.passengers}</div>
                  <div>✈ Range: {item.range}</div>
                </div>
                <ul className="space-y-2 pt-3 text-xs text-slate-600">
                  {item.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div id="benefits" className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200/80">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#202A36] bg-white px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3 shadow-sm">
            <Award className="w-3.5 h-3.5 text-amber-500" /> SkyElite Advantage
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Why Discerning Travelers Choose SkyElite
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Unrivaled luxury, guaranteed 15-minute tarmac arrival-to-wheels-up times, and zero airport terminal stress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: '15-Minute Tarmac Boarding',
              desc: 'Arrive at the private FBO terminal 15 minutes before departure. Chauffeured right to the aircraft steps.',
              icon: Clock
            },
            {
              title: 'Guaranteed Availability',
              desc: 'With only 4 hours notice, your preferred jet class is guaranteed anywhere across North America and Europe.',
              icon: ShieldCheck
            },
            {
              title: 'Pet Friendly Cabins',
              desc: 'Your furry family members fly right in the main cabin alongside you with zero crate restrictions.',
              icon: Sparkles
            }
          ].map((benefit, idx) => {
            const IconComp = benefit.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#202A36] text-amber-400 flex items-center justify-center">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{benefit.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{benefit.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
