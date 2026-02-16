import React from 'react';
import { heroBackgroundImage } from '../assets/images/hero';

const Hero: React.FC = () => {
  return (
    <>
      {/* Background Container - Fixed black base */}
      <div className="absolute inset-0 z-0 bg-black overflow-hidden">
        
        {/* Image Container - Reduced size and moved to the right on desktop */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[80%] z-0">
          {/* Color Tint Overlay - Applied specifically to the image area */}
          <div className="absolute"></div>
          
          <img 
            src={heroBackgroundImage} 
            alt="Table Tennis Training" 
            className="h-full object-cover transition-all duration-1000 scale-[0.7]"
            onError={(e) => {
              // Fallback if the image fails to load
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=2000";
            }}
          />
          
          {/* 
             SMOOTH BLENDING GRADIENTS:
             - The horizontal gradient now starts from the left of the image container to blend into the main black background.
          */}

        </div>

        {/* Global Left-to-Right Fade: Ensures the text area on the left is always clear black */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 z-20 bg-gradient-to-r from-black via-black to-transparent"></div>
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-4 w-full">
        {/* Content Div - Positioned on the left, now clearly separated from the background image */}
        <div className="max-w-lg">
          <h1 className="text-5xl md:text-7xl font-black italic mb-6 leading-tight">
            DESPERTE SEU <br />
            <span className="text-lime-400 text-shadow uppercase">Atleta</span> INTERIOR
          </h1>
          
          {/* Paragraph with text-justify alignment */}
          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed text-justify">
            Bem-vindo à <span className="text-white font-bold">GuildTT</span>! O lugar onde paixão e técnica se encontram no tênis de mesa! Oferecemos treinamento para todas as idades e níveis, com instrutores experientes, estrutura profissional e um ambiente motivador para você evoluir no esporte.
          </p>

          <a 
            href="#contato" 
            className="inline-block px-10 py-4 bg-transparent border-2 border-lime-400 text-lime-400 font-bold uppercase tracking-widest hover:bg-lime-400 hover:text-black transition-all duration-300"
          >
            Entrar em contato
          </a>
        </div>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute bottom-10 right-10 w-32 h-32 border-r-4 border-b-4 border-lime-400 opacity-20 z-30"></div>
    </>
  );
};

export default Hero;