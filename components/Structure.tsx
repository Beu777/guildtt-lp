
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
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header - Standardized pattern with requested 2px #D9D9D9 line */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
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

      {/* Content Div - Vertically centered */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="grid lg:grid-cols-[1fr_1.8fr] gap-16 items-center w-full">
          {/* Text Content Column - Reduced size proportion */}
          <div>
            <h1 className="text-3xl md:text-4xl font-black italic uppercase mb-4">Centro de Treinamento</h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Na <span className="text-white font-bold">GuildTT</span>, oferecemos um ambiente projetado para maximizar sua performance no tênis de mesa. Contamos com um piso especial para treinamento, 5 mesas de alta qualidade e uma localização privilegiada para sua comodidade. Aqui, você encontra o espaço ideal para evoluir no esporte com conforto e segurança. Confira ao lado um pouco de nossa estrutura!
            </p>
            <a 
              href="#contato" 
              className="inline-block px-8 py-3 bg-transparent border-2 border-white text-white font-bold uppercase text-sm tracking-widest hover:border-lime-400 hover:text-lime-400 transition-all"
            >
              Entrar em contato
            </a>
          </div>

          {/* Slider Column - Increased size and height (4:3) */}
          <div className="relative group w-full">
            <div className="aspect-[4/3] bg-zinc-900 overflow-hidden border border-white/10 relative">
              <img 
                src={images[currentIndex]} 
                alt={`Gym structure ${currentIndex + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700"
              />
              
              {/* Pagination Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentIndex ? 'bg-lime-400 scale-125' : 'bg-white/30 hover:bg-white/50'}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  ></button>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 flex items-center justify-center hover:bg-lime-400 transition-colors group/btn"
                aria-label="Previous image"
              >
                <i className="fa-solid fa-chevron-left text-white group-hover/btn:text-black text-xl"></i>
              </button>
              <button 
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 flex items-center justify-center hover:bg-lime-400 transition-colors group/btn"
                aria-label="Next image"
              >
                <i className="fa-solid fa-chevron-right text-white group-hover/btn:text-black text-xl"></i>
              </button>
            </div>
            {/* Ambient glow effect */}
            <div className="absolute -inset-1 bg-lime-400 opacity-0 blur-2xl -z-10 group-hover:opacity-10 transition-opacity"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Structure;
