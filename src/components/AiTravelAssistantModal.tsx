import React, { useState } from 'react';
import { Sparkles, Bot, X, Send, Loader2, Plane, Compass } from 'lucide-react';

interface AiTravelAssistantModalProps {
  onClose: () => void;
  onBookSuggestedRoute?: (fromCode: string, toCode: string) => void;
}

export const AiTravelAssistantModal: React.FC<AiTravelAssistantModalProps> = ({
  onClose,
  onBookSuggestedRoute
}) => {
  const [prompt, setPrompt] = useState<string>('');
  const [destination, setDestination] = useState<string>('Paris');
  const [style, setStyle] = useState<string>('Luxury Leisure');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/ai-travel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, destination, style })
      });
      const data = await res.json();
      setResponse(data.recommendation || 'Custom itinerary generated.');
    } catch (err) {
      setResponse('Failed to generate recommendation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl border border-slate-100 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 bg-[#202A36] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold">SkyElite AI Concierge</h3>
              <p className="text-xs text-slate-300">Powered by Gemini AI for bespoke private jet itineraries</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <div className="p-6 space-y-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Target Destination</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Aspen / Maldives / Zurich"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#202A36]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Travel Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#202A36] cursor-pointer"
                >
                  <option value="Luxury Leisure">Executive Leisure</option>
                  <option value="Business Transatlantic">Business Transatlantic</option>
                  <option value="Ski Getaway">Private Ski Charter</option>
                  <option value="Island Villa Escape">Island Villa Escape</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Specific Requests / Interests</label>
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Recommend a 3-day weekend private jet trip with fine dining and private helicopter transfers."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#202A36]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-2xl bg-[#202A36] text-white font-bold text-sm hover:bg-[#1a2229] transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating Bespoke Itinerary...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Generate AI Private Jet Itinerary
                </>
              )}
            </button>
          </form>

          {/* AI Response Output Box */}
          {response && (
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#202A36] uppercase tracking-wider">
                <Bot className="w-4 h-4 text-amber-500" /> Concierge Recommendation
              </div>
              <div className="text-slate-800 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
