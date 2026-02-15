
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <svg width="100" height="40" viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-14 w-auto">
            {/* Middle top vertical line */}
            <rect x="59" y="0" width="2" height="12" fill="white"/>
            
            {/* Left T */}
            <rect x="0" y="10" width="38" height="8" fill="white"/>
            <rect x="15" y="18" width="8" height="28" fill="white"/>
            
            {/* Right T */}
            <rect x="82" y="10" width="38" height="8" fill="white"/>
            <rect x="97" y="18" width="8" height="28" fill="white"/>
            
            {/* GUILD text */}
            <text x="60" y="42" fill="white" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Arial Black, sans-serif" letterSpacing="-1">GUILD</text>
          </svg>
          <div className="text-left">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Training Center</p>
          </div>
        </div>

        <div className="flex gap-8">
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fa-brands fa-instagram text-2xl"></i></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fa-brands fa-facebook text-2xl"></i></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fa-brands fa-whatsapp text-2xl"></i></a>
        </div>

        <div className="text-center md:text-right">
          <p className="text-gray-500 text-sm">© 2024 GuildTT. Todos os direitos reservados.</p>
          <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest mt-1">Design for Performance</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
