import React, { useState, useEffect } from 'react';
import { Film, Clock, Star, MapPin, Sparkles, Users, ArrowRight, ShieldAlert, Calendar } from 'lucide-react';
import { FILM_DETAILS } from '../data/initialData';

interface HeroSectionProps {
  onNominateClick: () => void;
  onCrewClick: () => void;
  onExploreKashmirClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNominateClick,
  onCrewClick,
  onExploreKashmirClick
}) => {
  // Countdown to October 15, 2026
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-10-15T23:59:59').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#070913]" id="hero-section">
      {/* Darkened Cinema Auditorium & Kashmir Backdrop Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity scale-105 pointer-events-none transition-transform duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=2000&q=80')`
        }}
      />

      {/* Atmospheric Overlays: Crimson Cinema Glow & Midnight Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-[#070913]/80 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070913] via-[#070913]/60 to-transparent pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#E50914]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#FFE600]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Notice: Official Chehra Films Kashmir Expedition */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-xs text-zinc-300 backdrop-blur-md shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse"></span>
          <span className="font-semibold text-white tracking-wide">CHEHRA FILMS ANNOUNCEMENT:</span>
          <span className="text-zinc-300">Feature Film Expedition to Gulmarg, Kashmir</span>
          <span className="hidden sm:inline-block text-zinc-500">•</span>
          <span className="hidden sm:inline-flex items-center text-amber-400 font-medium">
            <Clock className="w-3 h-3 mr-1" /> Deadline: Oct 15, 2026
          </span>
        </div>
      </div>

      {/* Center Cinematic Main Presentation (Inspired by the Black Red Modern Movie Theme) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          
          {/* Left / Main Typography Block */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[#FFE600] font-['Montserrat'] uppercase tracking-[0.35em] text-xs font-bold">
                Chehra Films Presents
              </span>
              <div className="h-px w-12 bg-[#FFE600]/40"></div>
              <span className="flex items-center text-xs text-emerald-400 font-medium bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-500/30">
                <MapPin className="w-3 h-3 mr-1" /> Gulmarg, Kashmir
              </span>
            </div>

            {/* Giant Iconic Red Typographic Title */}
            <div className="relative inline-block my-2">
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-['Montserrat',sans-serif] tracking-tighter text-[#E50914] uppercase leading-[0.88] drop-shadow-[0_10px_35px_rgba(229,9,20,0.3)]">
                FULL OF<br />
                <span className="flex items-center gap-2">
                  LIFE
                  {/* Red Square Accent from the theme image */}
                  <span className="inline-block w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9 bg-[#E50914] -mt-4 shadow-[0_0_15px_#E50914]"></span>
                </span>
              </h1>
            </div>

            <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal max-w-2xl leading-relaxed text-zinc-300">
              An unforgettable winter cinematic odyssey across the snow-laden peaks of Gulmarg. Exploring human resilience, love, and courage in the high Himalayas.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onNominateClick}
                id="hero-nomination-btn"
                className="group px-7 py-4 rounded-xl bg-[#E50914] hover:bg-[#c40811] text-white font-bold text-base transition-all duration-300 shadow-[0_8px_30px_rgba(229,9,20,0.45)] hover:shadow-[0_12px_40px_rgba(229,9,20,0.6)] hover:scale-[1.02] flex items-center gap-3 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#FFE600]" />
                <span>Submit Movie Nomination</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onCrewClick}
                id="hero-crew-btn"
                className="px-6 py-4 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-white font-semibold text-base border border-zinc-700/80 transition-all duration-200 hover:border-zinc-500 flex items-center gap-2.5 cursor-pointer backdrop-blur-sm"
              >
                <Users className="w-5 h-5 text-sky-400" />
                <span>Join Production Team</span>
              </button>

              <button
                onClick={onExploreKashmirClick}
                id="hero-kashmir-btn"
                className="px-4 py-4 text-zinc-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Explore Kashmir Locations</span>
              </button>
            </div>

          </div>

          {/* Right Presentation Side (Ratings, Schedule, Genre Pills, and Countdown) */}
          <div className="lg:col-span-4 flex flex-col justify-end space-y-6">
            
            {/* Countdown Box to Oct 15, 2026 */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-zinc-900/95 to-zinc-950/95 border border-zinc-800 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between text-xs text-zinc-400 font-medium mb-3">
                <span className="flex items-center text-amber-400">
                  <Calendar className="w-3.5 h-3.5 mr-1" /> NOMINATION DEADLINE
                </span>
                <span className="font-bold text-white">October 15, 2026</span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-zinc-800/80 rounded-lg p-2 border border-zinc-700/60">
                  <span className="block text-2xl font-black text-white font-mono">{timeLeft.days}</span>
                  <span className="text-[10px] uppercase text-zinc-400 tracking-wider">Days</span>
                </div>
                <div className="bg-zinc-800/80 rounded-lg p-2 border border-zinc-700/60">
                  <span className="block text-2xl font-black text-white font-mono">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[10px] uppercase text-zinc-400 tracking-wider">Hours</span>
                </div>
                <div className="bg-zinc-800/80 rounded-lg p-2 border border-zinc-700/60">
                  <span className="block text-2xl font-black text-white font-mono">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[10px] uppercase text-zinc-400 tracking-wider">Mins</span>
                </div>
                <div className="bg-zinc-800/80 rounded-lg p-2 border border-zinc-700/60">
                  <span className="block text-2xl font-black text-[#E50914] font-mono">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[10px] uppercase text-zinc-400 tracking-wider">Secs</span>
                </div>
              </div>

              <div className="mt-3 text-[11px] text-zinc-400 text-center flex items-center justify-center gap-1.5">
                <ShieldAlert className="w-3 h-3 text-amber-400 shrink-0" />
                <span>All entries must be submitted via this official platform</span>
              </div>
            </div>

            {/* Movie Stats & Metadata (matching uploaded theme layout) */}
            <div className="flex items-center gap-8 pt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-[#E50914] font-['Montserrat']">98%</span>
                <span className="text-sm font-semibold text-zinc-300">Anticipation<br/>Rating</span>
              </div>

              <div className="flex items-center gap-3 text-zinc-200">
                <div className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div className="text-sm font-semibold">
                  <span>45 Days</span>
                  <span className="block text-xs text-zinc-400 font-normal">Snow Schedule</span>
                </div>
              </div>
            </div>

            {/* Genre & Theme Tags (from the theme inspiration) */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['Drama', 'Alpine Romance', 'Winter Thrill', 'Kashmir Odyssey'].map((genre) => (
                <span
                  key={genre}
                  className="px-3.5 py-1.5 rounded-md bg-zinc-800/80 hover:bg-zinc-700 text-xs font-medium text-zinc-300 border border-zinc-700/50 transition-colors"
                >
                  {genre}
                </span>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Bottom Features Strip */}
      <div className="relative z-10 border-t border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left">
            <div>
              <span className="text-xs text-zinc-500 uppercase tracking-wider block">Production House</span>
              <span className="text-sm font-bold text-white font-['Cinzel']">Chehra Films</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 uppercase tracking-wider block">Shooting Terrain</span>
              <span className="text-sm font-bold text-white">Gulmarg & Apharwat (13,780 ft)</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 uppercase tracking-wider block">Official Inquiries</span>
              <span className="text-sm font-bold text-emerald-400 truncate block">sachinpareek026@gmail.com</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 uppercase tracking-wider block">Format</span>
              <span className="text-sm font-bold text-[#FFE600]">Anamorphic 8K Film</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
