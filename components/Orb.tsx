import React from 'react';

interface OrbProps {
  isActive: boolean;
}

export const Orb: React.FC<OrbProps> = ({ isActive }) => {
  return (
    <div className="relative flex items-center justify-center w-64 h-64 mb-12">
      {/* Outer Glow */}
      <div className={`absolute inset-0 rounded-full blur-3xl transition-opacity duration-1000 ${isActive ? 'bg-ethereal/40 opacity-100' : 'bg-mystic-700/20 opacity-50'}`}></div>
      
      {/* Core Orb */}
      <div className={`relative w-40 h-40 rounded-full bg-gradient-to-br from-mystic-900 to-black shadow-2xl flex items-center justify-center transition-all duration-700 ${isActive ? 'scale-110 animate-pulse' : 'scale-100 animate-float'}`}>
        
        {/* Inner Light */}
        <div className={`w-32 h-32 rounded-full bg-gradient-to-tr from-void to-mystic-700 opacity-80 flex items-center justify-center border border-mystic-500/30`}>
          <div className={`w-20 h-20 rounded-full bg-ethereal/10 blur-md transition-all duration-300 ${isActive ? 'scale-125 bg-ethereal/30' : 'scale-100'}`}></div>
        </div>

        {/* Orbiting particles (simulated with borders) */}
        <div className="absolute inset-0 rounded-full border border-ethereal/20 animate-[spin_10s_linear_infinite]"></div>
        <div className="absolute inset-2 rounded-full border border-mystic-500/10 animate-[spin_15s_linear_infinite_reverse]"></div>
      </div>
    </div>
  );
};