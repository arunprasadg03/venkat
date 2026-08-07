import React from 'react';
import { Destination } from '../types';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import { ArrowUpRight, Compass, Clock, Sparkles } from 'lucide-react';

interface PopularDestinationsProps {
  onSelectDestination: (destination: Destination) => void;
}

export const PopularDestinations: React.FC<PopularDestinationsProps> = ({ onSelectDestination }) => {
  return (
    <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#202A36] bg-slate-100 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
            <Compass className="w-3.5 h-3.5 text-amber-500" /> Curated Routes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Popular Global Destinations
          </h2>
          <p className="text-slate-500 text-base max-w-xl mt-2">
            Explore exclusive private jet terminals and non-stop luxury routes worldwide.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {POPULAR_DESTINATIONS.map((dest) => (
          <div
            key={dest.id}
            onClick={() => onSelectDestination(dest)}
            className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            {/* Destination Image with Badge */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={dest.image}
                alt={dest.city}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-md text-slate-900 text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                  {dest.tag}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-bold uppercase text-slate-300 block mb-0.5">{dest.country}</span>
                <h3 className="text-2xl font-extrabold">{dest.city}</h3>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <p className="text-slate-600 text-xs line-clamp-2">{dest.description}</p>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-bold block uppercase">Starting From</span>
                  <span className="text-xl font-extrabold text-[#202A36]">${dest.startingPrice.toLocaleString()}</span>
                </div>

                <button
                  type="button"
                  className="px-4 py-2 rounded-full bg-[#202A36] text-white font-semibold text-xs group-hover:bg-[#1a2229] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  Book Flight
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
