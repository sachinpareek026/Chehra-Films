import React from 'react';

interface ChehraLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textColor?: string;
  className?: string;
}

export const ChehraLogo: React.FC<ChehraLogoProps> = ({
  size = 'md',
  showText = true,
  textColor = 'text-white',
  className = ''
}) => {
  const sizeMap = {
    sm: { icon: 'w-8 h-8', text: 'text-lg', sub: 'text-[9px]' },
    md: { icon: 'w-11 h-11', text: 'text-xl', sub: 'text-[10px]' },
    lg: { icon: 'w-16 h-16', text: 'text-2xl', sub: 'text-xs' },
    xl: { icon: 'w-24 h-24', text: 'text-4xl', sub: 'text-sm' }
  };

  const current = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="chehra-films-brand-logo">
      {/* Visual Logo Container with Deep Cinema Navy Backdrop and Yellow Continuous Face Line */}
      <div 
        className={`${current.icon} rounded-xl bg-[#090D24] border border-[#FFE600]/30 flex items-center justify-center p-1.5 shadow-[0_0_18px_rgba(255,230,0,0.18)] shrink-0 transition-transform duration-300 hover:scale-105 hover:border-[#FFE600]/70`}
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_4px_rgba(255,230,0,0.6)]"
        >
          {/* Continuous Line Art Face inspired directly by the Chehra Films logo */}
          <path
            d="M 155 5
               C 120 30, 70 45, 45 48
               C 35 50, 30 55, 38 60
               C 50 67, 72 63, 62 82
               C 58 90, 58 105, 75 105
               C 85 105, 85 92, 75 92
               C 68 92, 70 115, 80 120
               L 95 120
               C 105 120, 100 128, 88 132
               C 80 135, 82 142, 92 145
               C 102 148, 115 140, 115 130
               C 115 110, 85 110, 85 130
               C 85 155, 120 162, 140 145
               C 152 135, 155 115, 152 95
               C 148 70, 130 70, 125 90
               C 120 115, 145 135, 140 160
               C 135 180, 100 190, 80 205"
            stroke="#FFE600"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className={`font-['Cinzel',serif] tracking-wider font-extrabold uppercase leading-none ${current.text} ${textColor} flex items-center gap-1.5`}>
            CHEHRA <span className="text-[#E50914] font-black">FILMS</span>
          </div>
          <span className={`font-['Montserrat',sans-serif] uppercase tracking-[0.28em] text-[#FFE600] font-semibold mt-1 ${current.sub}`}>
            Cinema with a Soul
          </span>
        </div>
      )}
    </div>
  );
};
