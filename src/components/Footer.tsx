import React from 'react';
import { ChehraLogo } from './ChehraLogo';
import { MapPin, Mail, Sparkles, Users, FileSpreadsheet, ShieldAlert, Film } from 'lucide-react';
import { FILM_DETAILS } from '../data/initialData';

interface FooterProps {
  onNavigate: (tab: 'home' | 'nominations' | 'crew' | 'admin' | 'kashmir') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#05070d] border-t border-zinc-800/80 pt-14 pb-10 text-zinc-400 text-xs" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <ChehraLogo size="lg" />
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Chehra Films is an independent cinematic studio dedicated to authentic visual storytelling, capturing the human face and raw spirit of high-altitude Himalayan landscapes.
            </p>
            <div className="flex items-center gap-2 text-zinc-300">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Project Base: Gulmarg, Kashmir • Pir Panjal Range</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-300">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="font-mono text-emerald-400">{FILM_DETAILS.adminEmail}</span>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">Production Portal</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  "Full of Life" Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('kashmir')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Gulmarg Kashmir Locations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('nominations')}
                  className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 cursor-pointer font-medium"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Nomination Form (Oct 15, 2026)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('crew')}
                  className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Users className="w-3 h-3 text-sky-400" />
                  <span>Join Production Crew</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Data & Excel Portal */}
          <div className="space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">Executive Access</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Excel Submissions Hub</span>
                </button>
              </li>
              <li>
                <span className="text-zinc-500 block">Recipient: {FILM_DETAILS.adminEmail}</span>
              </li>
              <li>
                <span className="text-zinc-500 block">Format: Multi-Sheet .XLSX & CSV</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Deadline Box */}
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>Mandatory Deadline</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              All nomination entries for <strong>"Full of Life"</strong> strictly end on <strong>October 15th, 2026</strong>. All submissions must be completed via this platform.
            </p>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} Chehra Films. All Rights Reserved. Feature Film "Full of Life" (Gulmarg, Kashmir Expedition).
          </div>
          <div className="flex items-center gap-4">
            <span className="text-zinc-400">Director: {FILM_DETAILS.director}</span>
            <span>•</span>
            <span className="text-emerald-400 font-mono">{FILM_DETAILS.adminEmail}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
