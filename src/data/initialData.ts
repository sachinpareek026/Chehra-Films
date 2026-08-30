import { FilmDetails, KashmirLocation, NominationEntry, ProductionCrewEntry } from '../types';

export const FILM_DETAILS: FilmDetails = {
  title: 'Full of Life',
  tagline: 'When the Himalayan snow meets the warmth of human spirit.',
  studioName: 'Chehra Films',
  locationTrip: 'Gulmarg, Kashmir',
  director: 'Sachin Pareek & Visionary Team',
  producer: 'Chehra Films Entertainment',
  nominationDeadline: 'October 15, 2026',
  targetTripDates: 'December 2026 – February 2027',
  adminEmail: 'sachinpareek026@gmail.com',
  logline: 'An emotionally charged odyssey set against the snowbound peaks of Gulmarg, exploring rediscovery, unyielding dreams, and love that defies the winter silence.',
  synopsis: `Set amidst the enchanting, snow-clad meadows and towering pine ridges of Gulmarg, Kashmir at 8,690 to 13,780 feet, 'Full of Life' is Chehra Films' flagship cinematic spectacle. The film captures the raw vulnerabilities and fierce resilience of souls arriving in the Pir Panjal range—each searching for their true reflection in the mirror of the valley. 

Shot with high-end anamorphic lenses across untouched Kashmiri alpine landscapes, this production brings together visionary actors, dedicated storytellers, and a fearless high-altitude crew to create an unforgettable cinematic landmark.`
};

export const GULMARG_LOCATIONS: KashmirLocation[] = [
  {
    name: 'Apharwat Peak & Phase II',
    altitude: '13,780 ft (4,200 m)',
    temperature: '-12°C to -4°C',
    description: 'The highest ski point in Asia, overlooking sweeping Himalayan glaciers and untouched powder slopes.',
    sceneHighlight: 'The climactic emotional monologue & dawn summit sequence.',
    image: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Gulmarg Gondola & Kangdoori Meadow',
    altitude: '10,000 ft (3,050 m)',
    temperature: '-6°C to 2°C',
    description: 'Iconic cable car crossing dense pine forests with sweeping views of the entire Kashmir Valley.',
    sceneHighlight: 'Romantic dialogue exchange suspended mid-air in the snowfall.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Drung Frozen Waterfall & Tangmarg',
    altitude: '7,200 ft (2,195 m)',
    temperature: '-8°C to -1°C',
    description: 'A surreal natural spectacle of crystalline frozen waterfalls and cascading ice formations.',
    sceneHighlight: 'The poetic flashback musical sequence amidst frozen icicles.',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Khilanmarg Ancient Pine Valley',
    altitude: '8,800 ft (2,680 m)',
    temperature: '-5°C to 3°C',
    description: 'Ancient deodar and pine forests blanketed in deep snow, framing wooden alpine cottages.',
    sceneHighlight: 'Intense nighttime dramatic chase and village bonfire revelation.',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1200&q=80'
  }
];

export const INITIAL_NOMINATIONS: NominationEntry[] = [
  {
    id: 'NOM-2026-081',
    type: 'nomination',
    fullName: 'Aarav Mir',
    email: 'aarav.mir.actor@gmail.com',
    phone: '+91 98201 44521',
    age: 28,
    city: 'Srinagar / Mumbai',
    roleCategory: 'Lead Actor / Actress',
    portfolioUrl: 'https://vimeo.com/aaravmir/showreel',
    previousWork: 'Lead in independent short "Valley of Echoes" (MAMI Festival 2024), 4 years theatre at NSD alumni workshop.',
    whyFullOfLife: 'Born in Kashmir, the raw winter of Gulmarg is in my blood. "Full of Life" represents the exact resilience and warmth that Kashmiri stories deserve on the grand screen.',
    auditionLink: 'https://drive.google.com/file/d/sample-audition-aarav/view',
    scriptAttachmentUrl: 'https://drive.google.com/file/d/monologue-sample/view',
    availableForGulmarg: true,
    preferredDates: 'Full schedule: Dec 2026 – Feb 2027',
    emergencyContact: 'Tariq Mir (+91 94190 22311)',
    status: 'Shortlisted',
    submittedAt: '2026-08-28 14:22',
    reviewerNotes: 'Strong Kashmiri accent control, magnetic screen presence. Scheduled for call.',
    isStarred: true
  },
  {
    id: 'NOM-2026-082',
    type: 'nomination',
    fullName: 'Meera Deshmukh',
    email: 'meera.music@soundwave.in',
    phone: '+91 97690 88231',
    age: 26,
    city: 'Pune / Delhi',
    roleCategory: 'Music Composer & Vocalist',
    portfolioUrl: 'https://soundcloud.com/meera-deshmukh/sufi-strings',
    previousWork: 'Original score for documentary "Echoes of Jhelum" (Best Background Score, Indie Cinema Awards 2025). Trained in Rabab and Classical fusion.',
    whyFullOfLife: 'The sonic atmosphere of snow and pine demands acoustic Rabab blended with contemporary strings. I have prepared 3 theme sketches.',
    auditionLink: 'https://soundcloud.com/meera-deshmukh/full-of-life-theme-demo',
    availableForGulmarg: true,
    preferredDates: 'On-location recording Dec 15-28 & Studio Post',
    emergencyContact: 'S. Deshmukh (+91 98220 99401)',
    status: 'Under Review',
    submittedAt: '2026-08-29 11:05',
    reviewerNotes: 'Superb Rabab acoustic sample. Very cinematic.',
    isStarred: true
  },
  {
    id: 'NOM-2026-083',
    type: 'nomination',
    fullName: 'Kabir Varma',
    email: 'kabir.varma.dop@gmail.com',
    phone: '+91 98112 33400',
    age: 33,
    city: 'Bengaluru',
    roleCategory: 'Director of Photography (Cinematographer)',
    portfolioUrl: 'https://kabirvarma.cinematography.com',
    previousWork: '2nd Unit DOP on Netflix feature "Himalayan Ridge", commercial campaigns in Ladakh at -18°C with ARRI Alexa Mini LF.',
    whyFullOfLife: 'High dynamic range in blinding snow requires meticulous ND filtering and warm anamorphic flare contrast. I want to build this visual signature.',
    auditionLink: 'https://vimeo.com/kabirvarma/snow-reel-2025',
    availableForGulmarg: true,
    preferredDates: 'Entire winter shoot schedule',
    emergencyContact: 'Anita Varma (+91 98112 33401)',
    status: 'New',
    submittedAt: '2026-08-30 09:40',
    isStarred: false
  }
];

export const INITIAL_CREW_ENTRIES: ProductionCrewEntry[] = [
  {
    id: 'CREW-2026-014',
    type: 'crew',
    fullName: 'Zubair Ahmad Lone',
    email: 'zubair.lone.prod@kashmircine.org',
    phone: '+91 94191 55678',
    city: 'Gulmarg / Baramulla',
    department: 'Line Production & Kashmiri Logistics',
    yearsOfExperience: 9,
    highAltitudeExperience: 'Managed 12+ Bollywood & International shoots in Gulmarg Phase 2, Sonamarg, and Pahalgam. Certified mountaineer with snowcat and snowmobile fleet access.',
    equipmentOwnedOrHandled: 'Heated production tents, portable high-output diesel generators with snow silencers, 4x4 chains vehicles, 2x Skidoo snowmobiles.',
    portfolioUrl: 'https://kashmirlineproduction.in/zubair-portfolio',
    previousCredits: 'Line Producer for "Winter Song" (2024), Location Manager for BBC World Docu-series (2023).',
    motivationForGulmarg: 'Gulmarg is my backyard. I know every pine slope and weather transition from Kangdoori to Apharwat peak.',
    availableForFullTrip: true,
    emergencyContact: 'Farooq Lone (+91 94190 11223)',
    status: 'Selected',
    submittedAt: '2026-08-27 16:30',
    reviewerNotes: 'Essential Kashmiri local partner. Contact confirmed.',
    isStarred: true
  },
  {
    id: 'CREW-2026-015',
    type: 'crew',
    fullName: 'Rohit Shenoy',
    email: 'rohit.drone.cinema@gmail.com',
    phone: '+91 99881 22334',
    city: 'Mumbai',
    department: 'Drone & Aerial Cinematography',
    yearsOfExperience: 6,
    highAltitudeExperience: 'Specialized cold-weather drone operator with pre-heated TB50 battery vaults up to 15,000 ft in Spiti Valley (-15°C).',
    equipmentOwnedOrHandled: 'DJI Inspire 3 with Zenmuse X9-8K Air, DJI Mavic 3 Pro Cine, high-altitude low-noise propellers, RTK positioning base.',
    portfolioUrl: 'https://vimeo.com/rohitshenoy/aerials',
    previousCredits: 'Aerial DP for National Geographic Winter Specials, Red Bull Alpine Series.',
    motivationForGulmarg: 'The majestic ridge lines of Pir Panjal deserve cinematic 8K ProRes aerial choreography.',
    availableForFullTrip: true,
    emergencyContact: 'Maya Shenoy (+91 99881 22330)',
    status: 'Shortlisted',
    submittedAt: '2026-08-29 18:15',
    reviewerNotes: 'Inspire 3 8K setup is perfect for the Apharwat summit scenes.',
    isStarred: true
  }
];

export const PRODUCTION_TIMELINE = [
  {
    date: 'October 15, 2026',
    title: 'Nomination & Entry Deadline',
    desc: 'Official portal submissions close strictly at 11:59 PM IST. All actor reels and crew applications freeze.'
  },
  {
    date: 'November 1, 2026',
    title: 'Shortlist Announcement & Screen Tests',
    desc: 'Director Sachin Pareek and Chehra Films panel announce shortlisted talents for virtual & studio readings.'
  },
  {
    date: 'December 10, 2026',
    title: 'Cast & Crew Assembly in Srinagar',
    desc: 'Acclimatization, costume trials with Kashmiri pherans, high-altitude gear check, and script table reads.'
  },
  {
    date: 'Dec 2026 – Feb 2027',
    title: 'Principle Photography: Gulmarg',
    desc: '45 days of intense cinematic filming across Gulmarg Gondola, Apharwat Summit, Drung, and pine forests.'
  }
];
