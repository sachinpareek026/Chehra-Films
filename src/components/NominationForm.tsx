import React, { useState } from 'react';
import { Sparkles, Calendar, User, Mail, Phone, MapPin, Film, Link as LinkIcon, FileText, CheckCircle2, AlertCircle, Send, Heart, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { NominationEntry, RoleCategory } from '../types';
import { FILM_DETAILS } from '../data/initialData';

interface NominationFormProps {
  onSuccess: (newEntry: NominationEntry) => void;
  onSwitchToCrew: () => void;
}

const ROLE_CATEGORIES: RoleCategory[] = [
  'Lead Actor / Actress',
  'Supporting Character',
  'Story & Screenplay Writer',
  'Music Composer & Vocalist',
  'Director of Photography (Cinematographer)',
  'Art & Set Designer',
  'Costume & Kashmiri Wardrobe Stylist',
  'Sound Designer & Foley Artist'
];

export const NominationForm: React.FC<NominationFormProps> = ({ onSuccess, onSwitchToCrew }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    city: '',
    roleCategory: 'Lead Actor / Actress' as RoleCategory,
    portfolioUrl: '',
    previousWork: '',
    whyFullOfLife: '',
    auditionLink: '',
    scriptAttachmentUrl: '',
    availableForGulmarg: true,
    preferredDates: 'Full Winter Window (Dec 2026 – Feb 2027)',
    emergencyContact: '',
    consent: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Please provide a contact phone number.');
      return;
    }
    if (!formData.portfolioUrl.trim()) {
      setError('Please provide a link to your portfolio, showreel, or profile.');
      return;
    }
    if (!formData.whyFullOfLife.trim()) {
      setError('Please tell us why you wish to be part of "Full of Life" in Gulmarg.');
      return;
    }
    if (!formData.consent) {
      setError('Please confirm that all provided details are accurate and you agree to terms.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const uniqueId = `NOM-2026-${Math.floor(100 + Math.random() * 900)}`;
      const now = new Date();
      const formattedDate = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const newEntry: NominationEntry = {
        id: uniqueId,
        type: 'nomination',
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        age: parseInt(formData.age) || 25,
        city: formData.city.trim() || 'Not specified',
        roleCategory: formData.roleCategory,
        portfolioUrl: formData.portfolioUrl.trim(),
        previousWork: formData.previousWork.trim() || 'First-time applicant / Rising talent',
        whyFullOfLife: formData.whyFullOfLife.trim(),
        auditionLink: formData.auditionLink.trim() || undefined,
        scriptAttachmentUrl: formData.scriptAttachmentUrl.trim() || undefined,
        availableForGulmarg: formData.availableForGulmarg,
        preferredDates: formData.preferredDates,
        emergencyContact: formData.emergencyContact.trim() || 'Available upon shortlist',
        status: 'New',
        submittedAt: formattedDate,
        isStarred: false
      };

      // Confetti burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setIsSubmitting(false);
      onSuccess(newEntry);
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8" id="nomination-form-container">
      
      {/* Header card with strict deadline */}
      <div className="rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-[#18080a] border border-zinc-800 p-6 sm:p-8 mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-60 h-60 bg-[#E50914]/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#ff4b53] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FFE600]" />
            Official Movie Nomination Entry
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Nomination Closes: <strong>October 15th, 2026</strong></span>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Montserrat'] tracking-tight">
          Casting & Story Nominations: <span className="text-[#E50914]">"Full of Life"</span>
        </h2>
        <p className="mt-2 text-zinc-300 text-sm sm:text-base leading-relaxed">
          Chehra Films invites actors, screenwriters, composers, and visionaries to submit their nomination for the upcoming feature film set in the snowbound wonderland of <strong>Gulmarg, Kashmir</strong>. All entries are reviewed by Director Sachin Pareek and will be cataloged directly into our executive submission database.
        </p>

        <div className="mt-4 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between text-xs text-zinc-400 gap-2">
          <span>Target Shoot Window: <strong>Dec 2026 – Feb 2027</strong> in Gulmarg</span>
          <button 
            type="button"
            onClick={onSwitchToCrew}
            className="text-sky-400 hover:text-sky-300 underline font-medium cursor-pointer"
          >
            Looking to join the technical/production team instead? Click here &rarr;
          </button>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="space-y-8" id="movie-nomination-form">
        
        {error && (
          <div className="p-4 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Candidate Personal Info */}
        <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <User className="w-5 h-5 text-[#E50914]" />
            <h3 className="text-lg font-bold text-white">1. Candidate Information</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Full Name <span className="text-[#E50914]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition-colors text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Email Address <span className="text-[#E50914]">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. name@domain.com"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition-colors text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Contact Phone / WhatsApp <span className="text-[#E50914]">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98765 43210"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition-colors text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  Age
                </label>
                <input
                  type="number"
                  min="16"
                  max="80"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  placeholder="24"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  City / State
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. Srinagar / Delhi"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Nomination Role & Portfolio */}
        <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Film className="w-5 h-5 text-[#FFE600]" />
            <h3 className="text-lg font-bold text-white">2. Nomination Category & Portfolio</h3>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Nomination Category <span className="text-[#E50914]">*</span>
              </label>
              <select
                value={formData.roleCategory}
                onChange={(e) => setFormData({ ...formData, roleCategory: e.target.value as RoleCategory })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:border-[#E50914] text-sm cursor-pointer"
              >
                {ROLE_CATEGORIES.map((role) => (
                  <option key={role} value={role} className="bg-zinc-900 text-white">
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Primary Showreel / Portfolio / IMDb / Instagram Profile Link <span className="text-[#E50914]">*</span>
              </label>
              <div className="relative">
                <LinkIcon className="w-4 h-4 text-zinc-500 absolute left-4 top-3.5" />
                <input
                  type="url"
                  required
                  value={formData.portfolioUrl}
                  onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                  placeholder="https://vimeo.com/your-reel or https://instagram.com/yourhandle"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
                />
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">Provide an active public link to view your acting reel, musical tracks, writing samples, or photography.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  Audition Video / Demo Track Link (Optional)
                </label>
                <input
                  type="url"
                  value={formData.auditionLink}
                  onChange={(e) => setFormData({ ...formData, auditionLink: e.target.value })}
                  placeholder="Google Drive, YouTube (unlisted), Soundcloud"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  Script Sample / Monologue PDF Link (Optional)
                </label>
                <input
                  type="url"
                  value={formData.scriptAttachmentUrl}
                  onChange={(e) => setFormData({ ...formData, scriptAttachmentUrl: e.target.value })}
                  placeholder="Link to PDF / Doc on Google Drive or Dropbox"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Brief Summary of Previous Work & Key Roles
              </label>
              <textarea
                rows={3}
                value={formData.previousWork}
                onChange={(e) => setFormData({ ...formData, previousWork: e.target.value })}
                placeholder="List major films, theatre plays, music albums, short films, or awards..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 3: The "Full of Life" & Kashmir Connection */}
        <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Heart className="w-5 h-5 text-[#E50914]" />
            <h3 className="text-lg font-bold text-white">3. Artistic Vision & Kashmir Expedition</h3>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Why "Full of Life"? Tell us your motivation & connection to Kashmir <span className="text-[#E50914]">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={formData.whyFullOfLife}
                onChange={(e) => setFormData({ ...formData, whyFullOfLife: e.target.value })}
                placeholder="What excites you about filming in the snowy wonderland of Gulmarg? How does the theme 'Full of Life' resonate with your personal artistic philosophy?"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                <input
                  type="checkbox"
                  id="gulmarg-available-check"
                  checked={formData.availableForGulmarg}
                  onChange={(e) => setFormData({ ...formData, availableForGulmarg: e.target.checked })}
                  className="w-5 h-5 rounded border-zinc-700 text-[#E50914] focus:ring-[#E50914] cursor-pointer"
                />
                <label htmlFor="gulmarg-available-check" className="text-xs text-zinc-300 cursor-pointer">
                  <strong className="block text-white text-sm">Available for Gulmarg Schedule</strong>
                  Willing and fit to travel to Kashmir for on-location filming in sub-zero winter temperatures.
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  Emergency Contact (Name & Number)
                </label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  placeholder="e.g. Parent/Spouse (+91 99999 00000)"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Declaration and Submit */}
        <div className="p-6 rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 space-y-4">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="nomination-consent"
              required
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="w-5 h-5 mt-0.5 rounded border-zinc-700 text-[#E50914] focus:ring-[#E50914] cursor-pointer"
            />
            <label htmlFor="nomination-consent" className="text-xs text-zinc-400 leading-relaxed cursor-pointer">
              I certify that all details submitted are authentic and genuine. I understand that the official nomination deadline is <strong>October 15, 2026</strong>, all entries are processed through Chehra Films' central portal, and shortlisted talents will be notified directly.
            </label>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-zinc-500">
              Direct submission to: <span className="text-emerald-400 font-mono">sachinpareek026@gmail.com</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              id="submit-nomination-btn"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#E50914] hover:bg-[#c40811] text-white font-bold text-base transition-all duration-300 shadow-[0_8px_30px_rgba(229,9,20,0.45)] hover:scale-[1.02] flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Registering Nomination...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Nomination for "Full of Life"</span>
                </>
              )}
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
