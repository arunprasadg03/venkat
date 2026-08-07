import React, { useState } from 'react';
import { Menu, X, Plane, ArrowRight, ShieldCheck, Sparkles, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeroSectionProps {
  onBookNowClick?: () => void;
  onDiscoverClick?: () => void;
  onNavClick?: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookNowClick,
  onDiscoverClick,
  onNavClick
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const { user, login, logout } = useAuth();

  const handleNav = (item: string) => {
    setMobileMenuOpen(false);
    if (onNavClick) {
      onNavClick(item.toLowerCase());
    } else {
      const target = document.getElementById(item.toLowerCase());
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Subtle Light Overlay for text legibility */}
        <div className="absolute inset-0 bg-white/10 backdrop-contrast-[1.02]" />

        {/* Content Wrapper */}
        <div className="relative h-full flex flex-col z-10">
          {/* Navigation Bar */}
          <nav className="w-full max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
            {/* Brand Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav('start')}>
              <div className="w-9 h-9 rounded-full bg-[#202A36] flex items-center justify-center text-white shadow-md">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <span className="text-2xl font-semibold text-gray-900 tracking-tight">
                SkyElite
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Start', 'Story', 'Rates', 'Benefits', 'FAQ'].map((item) => (
                <button
                  key={item}
                  onClick={() => handleNav(item)}
                  className="text-gray-900 hover:text-gray-700 font-medium transition-colors cursor-pointer text-base"
                >
                  {item}
                </button>
              ))}

              <button
                onClick={() => handleNav('my trips')}
                className="text-gray-900 hover:text-gray-700 font-medium transition-colors cursor-pointer text-base"
              >
                My Trips
              </button>

              {/* Auth Button */}
              {user ? (
                <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md border border-slate-200/80 pl-2 pr-3 py-1 rounded-full shadow-sm">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || 'User'} className="w-7 h-7 rounded-full" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center text-xs font-bold">
                      {user.displayName?.[0] || 'U'}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-slate-800 max-w-[120px] truncate">
                    {user.displayName || user.email}
                  </span>
                  <button
                    onClick={() => logout()}
                    title="Sign Out"
                    className="text-slate-500 hover:text-red-600 transition-colors p-1 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => login()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-slate-900 font-medium text-sm shadow-sm border border-slate-200 transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-amber-600" />
                  Sign In with Google
                </button>
              )}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-900 hover:bg-white/40 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-20 left-6 right-6 z-50 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-gray-100 transition-all duration-200">
              <div className="flex flex-col space-y-4">
                {['Start', 'Story', 'Rates', 'Benefits', 'FAQ'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNav(item)}
                    className="text-left text-gray-900 hover:text-gray-700 font-medium text-lg py-2 transition-colors border-b border-gray-100 last:border-none"
                  >
                    {item}
                  </button>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onBookNowClick) onBookNowClick();
                    }}
                    className="w-full py-3 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] font-medium transition-colors text-center shadow-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Content Area */}
          <main className="flex-1 flex items-center justify-center px-4">
            {/* Hero Content (centered) */}
            <div className="-mt-20 text-center max-w-4xl mx-auto flex flex-col items-center">
              {/* Small Uppercase Label */}
              <span className="text-sm font-semibold text-gray-600 tracking-wider mb-4 uppercase inline-flex items-center gap-1.5 bg-white/40 backdrop-blur-sm px-3.5 py-1 rounded-full border border-gray-200/50">
                <Sparkles className="w-3.5 h-3.5 text-gray-700" />
                PRIVATE JETS
              </span>

              {/* Large Two-Line Heading with Overlapping Effect */}
              <h1 className="flex flex-col items-center select-none">
                <span className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-500 leading-none tracking-tighter">
                  Premium.
                </span>
                <span
                  className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter"
                  style={{ color: '#202A36', marginTop: '-12px' }}
                >
                  Accessible.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mt-4 font-normal">
                Your dedication deserves recognition.
              </p>

              {/* Two Call-To-Action Buttons */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onDiscoverClick}
                  className="px-4 py-2 rounded-full bg-gray-300 text-gray-800 font-medium hover:bg-gray-400 transition-colors shadow-sm cursor-pointer flex items-center gap-2"
                >
                  Discover
                </button>
                <button
                  type="button"
                  onClick={onBookNowClick}
                  className="px-4 py-2 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] transition-colors shadow-md cursor-pointer flex items-center gap-2 font-medium"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </main>
        </div>
      </section>
    </div>
  );
};
