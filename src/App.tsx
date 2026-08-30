import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NominationForm } from './components/NominationForm';
import { ProductionCrewForm } from './components/ProductionCrewForm';
import { AdminDataPortal } from './components/AdminDataPortal';
import { KashmirShowcase } from './components/KashmirShowcase';
import { SubmissionSuccessModal } from './components/SubmissionSuccessModal';
import { Footer } from './components/Footer';
import { NominationEntry, ProductionCrewEntry, SubmissionStatus, AnySubmission } from './types';
import { INITIAL_NOMINATIONS, INITIAL_CREW_ENTRIES, FILM_DETAILS } from './data/initialData';
import { Film, MapPin, Sparkles, Users, FileSpreadsheet, ArrowRight, ShieldCheck, Heart, Award } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'nominations' | 'crew' | 'admin' | 'kashmir'>('home');
  
  // Persistent state for nominations
  const [nominations, setNominations] = useState<NominationEntry[]>(() => {
    const saved = localStorage.getItem('chehra_films_nominations');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing nominations from localStorage', e);
      }
    }
    return INITIAL_NOMINATIONS;
  });

  // Persistent state for production crew applicants
  const [crewEntries, setCrewEntries] = useState<ProductionCrewEntry[]>(() => {
    const saved = localStorage.getItem('chehra_films_crew');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing crew from localStorage', e);
      }
    }
    return INITIAL_CREW_ENTRIES;
  });

  const [submittedCandidate, setSubmittedCandidate] = useState<AnySubmission | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('chehra_films_nominations', JSON.stringify(nominations));
  }, [nominations]);

  useEffect(() => {
    localStorage.setItem('chehra_films_crew', JSON.stringify(crewEntries));
  }, [crewEntries]);

  // Handlers for Submissions
  const handleNominationSuccess = (newEntry: NominationEntry) => {
    setNominations((prev) => [newEntry, ...prev]);
    setSubmittedCandidate(newEntry);
  };

  const handleCrewSuccess = (newEntry: ProductionCrewEntry) => {
    setCrewEntries((prev) => [newEntry, ...prev]);
    setSubmittedCandidate(newEntry);
  };

  const handleUpdateNominationStatus = (
    id: string,
    status: SubmissionStatus,
    notes?: string,
    isStarred?: boolean
  ) => {
    setNominations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              ...(notes !== undefined && { reviewerNotes: notes }),
              ...(isStarred !== undefined && { isStarred })
            }
          : item
      )
    );
  };

  const handleUpdateCrewStatus = (
    id: string,
    status: SubmissionStatus,
    notes?: string,
    isStarred?: boolean
  ) => {
    setCrewEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              ...(notes !== undefined && { reviewerNotes: notes }),
              ...(isStarred !== undefined && { isStarred })
            }
          : item
      )
    );
  };

  const handleDeleteSubmission = (id: string, type: 'nomination' | 'crew') => {
    if (type === 'nomination') {
      setNominations((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCrewEntries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleAddSampleNomination = () => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    const sample: NominationEntry = {
      id: `NOM-2026-${randomNum}`,
      type: 'nomination',
      fullName: `Pooja Sharma ${randomNum}`,
      email: `pooja.actress${randomNum}@gmail.com`,
      phone: `+91 98331 ${randomNum}12`,
      age: 25,
      city: 'Chandigarh / Mumbai',
      roleCategory: 'Lead Actor / Actress',
      portfolioUrl: 'https://vimeo.com/poojasharma/showreel-2026',
      previousWork: 'Lead in Punjabi feature film "Sohni Dharti" & Natrang theatre productions.',
      whyFullOfLife: 'Filming in the snow of Gulmarg is a dream. "Full of Life" has such a poetic emotional core.',
      availableForGulmarg: true,
      preferredDates: 'Full schedule: Dec 2026 – Feb 2027',
      emergencyContact: 'R. Sharma (+91 98330 00112)',
      status: 'New',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isStarred: false
    };
    setNominations((prev) => [sample, ...prev]);
  };

  const handleAddSampleCrew = () => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    const sample: ProductionCrewEntry = {
      id: `CREW-2026-${randomNum}`,
      type: 'crew',
      fullName: `Vikramaditya Rawat ${randomNum}`,
      email: `vikram.sound${randomNum}@cinemix.in`,
      phone: `+91 97110 ${randomNum}90`,
      city: 'Dehradun / Delhi',
      department: 'Sound Engineering (Sub-Zero Recording)',
      yearsOfExperience: 7,
      highAltitudeExperience: 'Recorded sync sound in Kedarnath at -8°C with heated Sound Devices mixer bag.',
      equipmentOwnedOrHandled: 'Sound Devices 833, Schoeps CMIT 5U, 4x Wisycom Wireless, Rycote Cyclone wind protection.',
      portfolioUrl: 'https://soundcraft.in/vikram-reel',
      previousCredits: 'Location Sound recordist for "Mountain Wind" (Amazon Prime documentary).',
      motivationForGulmarg: 'Capturing clean audio in heavy snowfall requires specialized acoustic technique and thermal preparation.',
      availableForFullTrip: true,
      emergencyContact: 'Sunita Rawat (+91 97110 00011)',
      status: 'New',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isStarred: false
    };
    setCrewEntries((prev) => [sample, ...prev]);
  };

  const totalSubmissions = nominations.length + crewEntries.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#070913] text-zinc-100 selection:bg-[#E50914] selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalSubmissions={totalSubmissions}
      />

      {/* Main Content Areas */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-16">
            <HeroSection
              onNominateClick={() => {
                setActiveTab('nominations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCrewClick={() => {
                setActiveTab('crew');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onExploreKashmirClick={() => {
                setActiveTab('kashmir');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Film Overview & The "Chehra Films" Mission */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Left Story Synopsis */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE600]/10 border border-[#FFE600]/30 text-[#FFE600] text-xs font-bold uppercase tracking-wider">
                    <Film className="w-3.5 h-3.5" />
                    Feature Film Synopsis
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-['Montserrat'] tracking-tight">
                    "Full of Life"
                  </h2>
                  <p className="text-lg text-amber-400 font-['Cinzel'] italic">
                    "{FILM_DETAILS.tagline}"
                  </p>

                  <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
                    <p>{FILM_DETAILS.synopsis}</p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-zinc-800">
                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider block">Shooting Location</span>
                      <span className="text-sm font-bold text-white">Gulmarg, Kashmir</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider block">Altitude Range</span>
                      <span className="text-sm font-bold text-emerald-400">8,690 – 13,780 ft</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider block">Nomination Closes</span>
                      <span className="text-sm font-bold text-[#E50914]">Oct 15, 2026</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => setActiveTab('nominations')}
                      className="px-6 py-3.5 rounded-xl bg-[#E50914] hover:bg-[#c40811] text-white font-bold text-sm shadow-[0_4px_20px_rgba(229,9,20,0.35)] flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                    >
                      <Sparkles className="w-4 h-4 text-[#FFE600]" />
                      <span>Submit Nomination</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('kashmir')}
                      className="px-5 py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-sm flex items-center gap-2 cursor-pointer border border-zinc-700"
                    >
                      <MapPin className="w-4 h-4 text-emerald-400" />
                      <span>Explore Gulmarg Locations</span>
                    </button>
                  </div>
                </div>

                {/* Right Visual Frame inspired by Kashmir Snow & Cinema */}
                <div className="lg:col-span-5 relative">
                  <div className="relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950">
                    <img
                      src="https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1000&q=80"
                      alt="Gulmarg Snow Peak"
                      referrerPolicy="no-referrer"
                      className="w-full h-[420px] object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-zinc-900/90 backdrop-blur-md border border-zinc-800 text-xs space-y-2">
                      <div className="flex items-center justify-between text-[#FFE600] font-bold">
                        <span>Apharwat Peak • Phase 2</span>
                        <span className="font-mono">13,780 FT</span>
                      </div>
                      <p className="text-zinc-300 text-[11px] leading-tight">
                        Asia's highest winter filming terrain. The setting for the climactic sequences of "Full of Life".
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Kashmir Showcase Component */}
            <KashmirShowcase
              onNominateClick={() => {
                setActiveTab('nominations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCrewClick={() => {
                setActiveTab('crew');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {activeTab === 'nominations' && (
          <NominationForm
            onSuccess={handleNominationSuccess}
            onSwitchToCrew={() => {
              setActiveTab('crew');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'crew' && (
          <ProductionCrewForm
            onSuccess={handleCrewSuccess}
            onSwitchToNomination={() => {
              setActiveTab('nominations');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'kashmir' && (
          <KashmirShowcase
            onNominateClick={() => {
              setActiveTab('nominations');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCrewClick={() => {
              setActiveTab('crew');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDataPortal
            nominations={nominations}
            crewEntries={crewEntries}
            onUpdateNominationStatus={handleUpdateNominationStatus}
            onUpdateCrewStatus={handleUpdateCrewStatus}
            onAddSampleNomination={handleAddSampleNomination}
            onAddSampleCrew={handleAddSampleCrew}
            onDeleteSubmission={handleDeleteSubmission}
          />
        )}
      </main>

      {/* Submission Success Modal */}
      <SubmissionSuccessModal
        submission={submittedCandidate}
        onClose={() => setSubmittedCandidate(null)}
        onViewInPortal={() => setActiveTab('admin')}
      />

      {/* Footer */}
      <Footer onNavigate={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

    </div>
  );
}
