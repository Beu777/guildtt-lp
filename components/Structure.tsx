
import React, { useState } from 'react';
import { structureImages as images } from '../assets/images/structure';

const Structure: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 flex flex-col">
      {/* Section Header */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="w-full">
          <div className="flex items-center gap-4 mb-2 w-full">
            <i className="fa-solid fa-building text-lime-400 text-2xl"></i>
            <div className="flex items-center flex-grow">
              <div className="h-1.5 w-24 md:w-64 bg-lime-400 rounded-full"></div>
              <div className="h-[2px] flex-grow bg-[#D9D9D9]"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic uppercase">
            NOSSA <span className="text-lime-400">ESTRUTURA</span>
          </h2>
        </div>
      </div>

      {/* Content Div */}
      <div className="w-full">
        <div className="grid lg:grid-cols-[1fr_1.8fr] gap-12 lg:gap-20 items-center w-full">
          {/* Text Content Column */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h3 className="text-3xl md:text-4xl font-black italic uppercase mb-6 leading-tight">Centro de Treinamento</h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Na <span className="text-white font-bold">GuildTT</span>, oferecemos um ambiente projetado para maximizar sua performance no tênis de mesa. Contamos com um piso especial para treinamento, 5 mesas de alta qualidade e uma localização privilegiada para sua comodidade. Aqui, você encontra o espaço ideal para evoluir no esporte com conforto e segurança. Confira ao lado um pouco de nossa estrutura!
            </p>
            <a 
              href="#contato" 
              className="inline-block px-8 py-4 bg-transparent border-2 border-white text-white font-bold uppercase text-sm tracking-widest hover:border-lime-400 hover:text-lime-400 transition-all"
            >
              Entrar em contato
            </a>
          </div>

          {/* Slider Column - 90% width on responsive/mobile and constrained on desktop */}
          <div className="relative group w-full order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="w-[90%] mx-auto lg:mx-0 lg:w-full lg:max-w-3xl aspect-[4/3] bg-zinc-900 overflow-hidden border border-white/10 relative shadow-2xl">
              <img 
                src={images[currentIndex]} 
                alt={`Gym structure ${currentIndex + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?auto=format&fit=crop&q=80&w=800&sig=${currentIndex}`;
                }}
              />
              
              {/* Pagination Dots */}
              <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-30">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all ${idx === currentIndex ? 'bg-lime-400 scale-125' : 'bg-white/30 hover:bg-white/50'}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  ></button>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button 
                onClick={handlePrev}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-lime-400 transition-all group/btn z-30"
                aria-label="Previous image"
              >
                <i className="fa-solid fa-chevron-left text-white group-hover/btn:text-black text-sm md:text-xl"></i>
              </button>
              <button 
                onClick={handleNext}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-lime-400 transition-all group/btn z-30"
                aria-label="Next image"
              >
                <i className="fa-solid fa-chevron-right text-white group-hover/btn:text-black text-sm md:text-xl"></i>
              </button>
              
              {/* Overlay Gradients */}
              <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-black/40 to-transparent pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-black/40 to-transparent pointer-events-none"></div>
            </div>
            {/* Ambient glow effect */}
            <div className="absolute -inset-2 bg-lime-400/20 blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Structure;
