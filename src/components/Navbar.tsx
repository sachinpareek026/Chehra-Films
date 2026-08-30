import React from 'react';
import { ChehraLogo } from './ChehraLogo';
import { Film, Users, FileSpreadsheet, MapPin, Sparkles, Clock } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'nominations' | 'crew' | 'admin' | 'kashmir';
  setActiveTab: (tab: 'home' | 'nominations' | 'crew' | 'admin' | 'kashmir') => void;
  totalSubmissions: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, totalSubmissions }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#070913]/90 backdrop-blur-md border-b border-zinc-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
            id="nav-logo-btn"
          >
            <ChehraLogo size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-3">
            <button
              onClick={() => setActiveTab('home')}
              id="nav-link-home"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-zinc-800/90 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              <Film className="w-4 h-4 text-[#E50914]" />
              <span>Full of Life</span>
            </button>

            <button
              onClick={() => setActiveTab('kashmir')}
              id="nav-link-kashmir"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                activeTab === 'kashmir'
                  ? 'bg-zinc-800/90 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Gulmarg Trip</span>
            </button>

            <button
              onClick={() => setActiveTab('nominations')}
              id="nav-link-nominations"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 relative cursor-pointer ${
                activeTab === 'nominations'
                  ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.35)]'
                  : 'text-zinc-300 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#FFE600]" />
              <span>Nomination Form</span>
              <span className="hidden xl:inline-flex items-center text-[10px] bg-black/40 px-1.5 py-0.5 rounded text-amber-300 font-semibold uppercase tracking-wider">
                Oct 15, 2026
              </span>
            </button>

            <button
              onClick={() => setActiveTab('crew')}
              id="nav-link-crew"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                activeTab === 'crew'
                  ? 'bg-zinc-800/90 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              <Users className="w-4 h-4 text-sky-400" />
              <span>Join Crew</span>
            </button>

            <div className="h-5 w-px bg-zinc-800 mx-1"></div>

            {/* Admin / Sachin Pareek Excel & Submissions Hub */}
            <button
              onClick={() => setActiveTab('admin')}
              id="nav-link-admin"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 cursor-pointer border ${
                activeTab === 'admin'
                  ? 'bg-emerald-950/80 border-emerald-500/80 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'bg-zinc-900/80 border-emerald-500/30 text-emerald-400 hover:bg-emerald-950/40 hover:border-emerald-500/60'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold">Excel Data Portal</span>
              {totalSubmissions > 0 && (
                <span className="bg-emerald-500 text-black font-extrabold text-[11px] px-1.5 py-0.2 rounded-full">
                  {totalSubmissions}
                </span>
              )}
            </button>
          </nav>

          {/* Quick CTA on Mobile / Tablet */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setActiveTab('nominations')}
              className="bg-[#E50914] text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Nominate</span>
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className="bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-xs font-bold px-2.5 py-2 rounded-lg flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Excel ({totalSubmissions})</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary navigation strip */}
        <div className="flex md:hidden overflow-x-auto py-2 gap-2 border-t border-zinc-800/60 no-scrollbar">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'home' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
          >
            Movie Details
          </button>
          <button
            onClick={() => setActiveTab('kashmir')}
            className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'kashmir' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
          >
            Gulmarg Trip
          </button>
          <button
            onClick={() => setActiveTab('nominations')}
            className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'nominations' ? 'bg-[#E50914] text-white' : 'text-zinc-400'}`}
          >
            Nomination Form
          </button>
          <button
            onClick={() => setActiveTab('crew')}
            className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'crew' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
          >
            Join Crew Form
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'admin' ? 'bg-emerald-900 text-emerald-300' : 'text-emerald-400'}`}
          >
            Data Portal (Excel)
          </button>
        </div>

      </div>
    </header>
  );
};
