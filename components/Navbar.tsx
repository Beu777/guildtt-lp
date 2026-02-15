
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo Replacement */}
        <div className="flex items-center">
          <svg width="100" height="40" viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto">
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
        </div>

        {/* Contact Info (Desktop) */}
        <div className="hidden lg:flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-phone text-lime-400"></i>
            <span>+55 15 99194-5353</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-lime-400 transition-colors"><i className="fa-brands fa-instagram text-lg"></i></a>
            <a href="#" className="hover:text-lime-400 transition-colors"><i className="fa-brands fa-facebook text-lg"></i></a>
            <a href="#" className="hover:text-lime-400 transition-colors"><i className="fa-brands fa-youtube text-lg"></i></a>
          </div>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 font-semibold text-sm uppercase tracking-wider">
          <a href="#home" className="hover:text-lime-400 transition-colors">Home</a>
          <a href="#estrutura" className="hover:text-lime-400 transition-colors">Estrutura</a>
          <a href="#galeria" className="hover:text-lime-400 transition-colors">Galeria</a>
          <a href="#localizacao" className="hover:text-lime-400 transition-colors">Localização</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
