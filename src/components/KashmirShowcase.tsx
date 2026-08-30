import React from 'react';
import { MapPin, Thermometer, Mountain, Snowflake, Compass, Film, Sparkles, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { GULMARG_LOCATIONS, PRODUCTION_TIMELINE, FILM_DETAILS } from '../data/initialData';

interface KashmirShowcaseProps {
  onNominateClick: () => void;
  onCrewClick: () => void;
}

export const KashmirShowcase: React.FC<KashmirShowcaseProps> = ({ onNominateClick, onCrewClick }) => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16" id="kashmir-expedition-section">
      
      {/* Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5" />
          Location & Trip Title: Gulmarg, Kashmir
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-white font-['Montserrat'] tracking-tight">
          Filming in the Crown of the Himalayas
        </h2>

        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
          For <strong>"Full of Life"</strong>, Chehra Films embarks on a 45-day high-altitude winter expedition across Gulmarg, Jammu & Kashmir. Rising from pine-covered alpine meadows at 8,690 ft to the glacier ridges of Apharwat at 13,780 ft, every frame is an ode to the living spirit of Kashmir.
        </p>
      </div>

      {/* Locations Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GULMARG_LOCATIONS.map((loc, idx) => (
          <div
            key={loc.name}
            className="group relative rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden shadow-xl hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Location Image with moody overlay */}
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-zinc-950">
              <img
                src={loc.image}
                alt={loc.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />

              {/* Badges on image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1 border border-white/10">
                  <Mountain className="w-3.5 h-3.5 text-emerald-400" />
                  {loc.altitude}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-sky-300 text-xs font-semibold flex items-center gap-1 border border-white/10">
                  <Thermometer className="w-3.5 h-3.5 text-sky-400" />
                  {loc.temperature}
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#E50914] transition-colors">
                  {loc.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {loc.description}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 text-xs">
                <span className="text-amber-400 font-bold uppercase tracking-wider block mb-1">
                  Scene & Cinematic Highlight:
                </span>
                <span className="text-zinc-300">{loc.sceneHighlight}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Production Specifications & Technical Standards */}
      <div className="rounded-2xl bg-zinc-900/90 border border-zinc-800 p-8 shadow-xl">
        <h3 className="text-xl sm:text-2xl font-bold text-white font-['Montserrat'] mb-6 flex items-center gap-2">
          <Film className="w-6 h-6 text-[#E50914]" />
          <span>Chehra Films Technical Standards for "Full of Life"</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs text-zinc-300">
          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
            <span className="font-bold text-white text-sm block text-[#FFE600]">Anamorphic Optics</span>
            <p className="text-zinc-400">Master anamorphic primes with custom anti-reflective coatings designed to capture soft Himalayan snow flares and intimate closeups.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
            <span className="font-bold text-white text-sm block text-sky-400">Sub-Zero Audio</span>
            <p className="text-zinc-400">Custom thermal windscreens and heated battery transmitters capturing the delicate crunch of powder snow and authentic Kashmiri dialogues.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
            <span className="font-bold text-white text-sm block text-emerald-400">Authentic Wardrobe</span>
            <p className="text-zinc-400">Traditional Kashmiri Tilla embroidery, woolen pherans, and hand-woven shawls curated by local artisans in Srinagar and Baramulla.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
            <span className="font-bold text-white text-sm block text-[#E50914]">Original Kashmiri Score</span>
            <p className="text-zinc-400">Acoustic fusion of traditional Rabab, Santur, and orchestral strings composed exclusively for the theatrical release.</p>
          </div>
        </div>
      </div>

      {/* Production Timeline Milestones */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-[#FFE600] font-bold">Key Milestones</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white font-['Montserrat'] mt-1">
            "Full of Life" Production Road Map
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRODUCTION_TIMELINE.map((item, index) => (
            <div
              key={item.title}
              className={`p-5 rounded-2xl border transition-all ${
                index === 0
                  ? 'bg-gradient-to-b from-[#E50914]/15 to-zinc-900 border-[#E50914]/40 shadow-lg'
                  : 'bg-zinc-900/70 border-zinc-800'
              }`}
            >
              <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-bold font-mono uppercase mb-2 ${
                index === 0 ? 'bg-[#E50914] text-white' : 'bg-zinc-800 text-zinc-300'
              }`}>
                {item.date}
              </span>
              <h4 className="text-base font-bold text-white mb-1">{item.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Dual Action Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-800 p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
        <div>
          <h3 className="text-2xl font-bold text-white font-['Montserrat']">
            Ready to be a part of <span className="text-[#E50914]">"Full of Life"</span> in Gulmarg?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Nomination entries strictly close on <strong>October 15th, 2026</strong>. Technical crew applications are open now.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onNominateClick}
            className="px-6 py-3.5 rounded-xl bg-[#E50914] hover:bg-[#c40811] text-white font-bold text-sm transition-all shadow-[0_4px_20px_rgba(229,9,20,0.4)] flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#FFE600]" />
            <span>Nominate for Movie</span>
          </button>
          <button
            onClick={onCrewClick}
            className="px-5 py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-sm transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Users className="w-4 h-4 text-sky-400" />
            <span>Join Production Crew</span>
          </button>
        </div>
      </div>

    </div>
  );
};
