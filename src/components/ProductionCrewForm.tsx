import React, { useState } from 'react';
import { Users, Camera, Wrench, Shield, Send, AlertCircle, Sparkles, MapPin, CheckCircle2, Link as LinkIcon, Radio } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ProductionCrewEntry, CrewDepartment } from '../types';

interface ProductionCrewFormProps {
  onSuccess: (newEntry: ProductionCrewEntry) => void;
  onSwitchToNomination: () => void;
}

const CREW_DEPARTMENTS: CrewDepartment[] = [
  'Camera & Lighting (High-Altitude Rigging)',
  'Sound Engineering (Sub-Zero Recording)',
  'Drone & Aerial Cinematography',
  'Line Production & Kashmiri Logistics',
  'Assistant Direction (AD Team)',
  'Costume, Hair & Winter Makeup',
  'Mountain Safety & High-Altitude Medic',
  'Post-Production, DIT & Editing'
];

export const ProductionCrewForm: React.FC<ProductionCrewFormProps> = ({ onSuccess, onSwitchToNomination }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    department: 'Camera & Lighting (High-Altitude Rigging)' as CrewDepartment,
    yearsOfExperience: '3',
    highAltitudeExperience: '',
    equipmentOwnedOrHandled: '',
    portfolioUrl: '',
    previousCredits: '',
    motivationForGulmarg: '',
    availableForFullTrip: true,
    emergencyContact: '',
    consent: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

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
      setError('Please provide a portfolio, showreel, or resume link.');
      return;
    }
    if (!formData.motivationForGulmarg.trim()) {
      setError('Please describe your motivation to join the Gulmarg expedition.');
      return;
    }
    if (!formData.consent) {
      setError('Please accept the production declaration terms.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const uniqueId = `CREW-2026-${Math.floor(100 + Math.random() * 900)}`;
      const now = new Date();
      const formattedDate = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const newEntry: ProductionCrewEntry = {
        id: uniqueId,
        type: 'crew',
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim() || 'Not specified',
        department: formData.department,
        yearsOfExperience: parseInt(formData.yearsOfExperience) || 2,
        highAltitudeExperience: formData.highAltitudeExperience.trim() || 'First high-altitude feature experience',
        equipmentOwnedOrHandled: formData.equipmentOwnedOrHandled.trim() || 'Standard industry cinema kit',
        portfolioUrl: formData.portfolioUrl.trim(),
        previousCredits: formData.previousCredits.trim() || 'Independent short films / freelance commercials',
        motivationForGulmarg: formData.motivationForGulmarg.trim(),
        availableForFullTrip: formData.availableForFullTrip,
        emergencyContact: formData.emergencyContact.trim() || 'Available upon selection',
        status: 'New',
        submittedAt: formattedDate,
        isStarred: false
      };

      confetti({
        particleCount: 90,
        spread: 60,
        origin: { y: 0.6 }
      });

      setIsSubmitting(false);
      onSuccess(newEntry);
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8" id="crew-form-container">
      
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900/95 to-[#0b1b2b] border border-zinc-800 p-6 sm:p-8 mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-60 h-60 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-sky-400" />
            Join the Production Team
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>Kashmir Expedition Crew (Gulmarg)</span>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Montserrat'] tracking-tight">
          Technical & Production Crew: <span className="text-sky-400">"Full of Life"</span>
        </h2>
        <p className="mt-2 text-zinc-300 text-sm sm:text-base leading-relaxed">
          Chehra Films is putting together a high-caliber filming crew capable of braving sub-zero temperatures (-15°C) and demanding alpine conditions across Gulmarg Gondola Phase 2, Apharwat Peak, and Drung Valley.
        </p>

        <div className="mt-4 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between text-xs text-zinc-400 gap-2">
          <span>Expedition Base: <strong>Gulmarg, Kashmir</strong> (Winter 2026-27)</span>
          <button 
            type="button"
            onClick={onSwitchToNomination}
            className="text-amber-400 hover:text-amber-300 underline font-medium cursor-pointer"
          >
            Looking for Actor / Casting Nomination instead? Click here &rarr;
          </button>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="space-y-8" id="production-crew-form">
        
        {error && (
          <div className="p-4 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Crew Details */}
        <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Users className="w-5 h-5 text-sky-400" />
            <h3 className="text-lg font-bold text-white">1. Crew Member Profile</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Full Name <span className="text-sky-400">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Sameer Khan"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Email Address <span className="text-sky-400">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. sameer.camera@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Contact Phone / WhatsApp <span className="text-sky-400">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98123 45678"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  City of Origin
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. Mumbai / Srinagar"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                  Years of Exp.
                </label>
                <input
                  type="number"
                  min="0"
                  max="40"
                  value={formData.yearsOfExperience}
                  onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                  placeholder="4"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Department & Equipment Specialization */}
        <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Camera className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">2. Production Department & Technical Mastery</h3>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Production Department <span className="text-sky-400">*</span>
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value as CrewDepartment })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:border-sky-400 text-sm cursor-pointer"
              >
                {CREW_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept} className="bg-zinc-900 text-white">
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Showreel / Equipment Portfolio / IMDb Profile URL <span className="text-sky-400">*</span>
              </label>
              <div className="relative">
                <LinkIcon className="w-4 h-4 text-zinc-500 absolute left-4 top-3.5" />
                <input
                  type="url"
                  required
                  value={formData.portfolioUrl}
                  onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                  placeholder="https://vimeo.com/your-cinematography or LinkedIn / Drive portfolio"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Equipment Owned, Operated, or Managed
              </label>
              <input
                type="text"
                value={formData.equipmentOwnedOrHandled}
                onChange={(e) => setFormData({ ...formData, equipmentOwnedOrHandled: e.target.value })}
                placeholder="e.g. ARRI Alexa Mini LF, RED V-Raptor, Cooke Anamorphics, Sound Devices 833, DJI Inspire 3"
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                High-Altitude / Cold-Weather Filming Experience (Describe past mountain shoots)
              </label>
              <textarea
                rows={3}
                value={formData.highAltitudeExperience}
                onChange={(e) => setFormData({ ...formData, highAltitudeExperience: e.target.value })}
                placeholder="Describe any prior experience shooting in snow, high altitudes (8,000+ ft), cold battery management, thermal rigging, etc."
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Notable Film, OTT, or Commercial Credits
              </label>
              <textarea
                rows={2}
                value={formData.previousCredits}
                onChange={(e) => setFormData({ ...formData, previousCredits: e.target.value })}
                placeholder="List recent productions, feature films, TV commercials, documentary credits..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Motivation & Commitment */}
        <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Wrench className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">3. Motivation & Trip Logistics</h3>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-300 tracking-wider mb-2">
                Why do you want to join Chehra Films for the Kashmir Expedition? <span className="text-sky-400">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={formData.motivationForGulmarg}
                onChange={(e) => setFormData({ ...formData, motivationForGulmarg: e.target.value })}
                placeholder="Share your enthusiasm for filming in Kashmir and how you will contribute to the production team..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                <input
                  type="checkbox"
                  id="crew-available-trip"
                  checked={formData.availableForFullTrip}
                  onChange={(e) => setFormData({ ...formData, availableForFullTrip: e.target.checked })}
                  className="w-5 h-5 rounded border-zinc-700 text-sky-500 focus:ring-sky-500 cursor-pointer"
                />
                <label htmlFor="crew-available-trip" className="text-xs text-zinc-300 cursor-pointer">
                  <strong className="block text-white text-sm">Full 45-Day Winter Schedule</strong>
                  Available for full deployment during the Gulmarg winter shooting schedule.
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
                  placeholder="e.g. Next of Kin (+91 99000 11223)"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 text-sm"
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
              id="crew-consent"
              required
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="w-5 h-5 mt-0.5 rounded border-zinc-700 text-sky-500 focus:ring-sky-500 cursor-pointer"
            />
            <label htmlFor="crew-consent" className="text-xs text-zinc-400 leading-relaxed cursor-pointer">
              I agree to all production safety guidelines, high-altitude protocols, and certify that all submitted technical experience is accurate. All data is processed securely and directly synced with Chehra Films management.
            </label>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-zinc-500">
              Synchronized with: <span className="text-emerald-400 font-mono">sachinpareek026@gmail.com</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              id="submit-crew-btn"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-base transition-all duration-300 shadow-[0_8px_30px_rgba(2,132,199,0.4)] hover:scale-[1.02] flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Crew Application...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Join Production Crew in Gulmarg</span>
                </>
              )}
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
