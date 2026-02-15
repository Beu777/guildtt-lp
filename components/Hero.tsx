import React from 'react';

const Hero: React.FC = () => {
  return (
    <>
      {/* Background Image / Overlay - Absolute to fill the h-screen section parent */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=2000" 
          alt="Table Tennis" 
          className="w-full h-full object-cover opacity-60 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        {/* Content Div - Width decreased to max-w-lg to occupy less space horizontally */}
        <div className="max-w-lg">
          <h1 className="text-5xl md:text-7xl font-black italic mb-6 leading-tight">
            DESPERTE SEU <br />
            <span className="text-lime-400 text-shadow">ATLETA</span> INTERIOR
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
      <div className="absolute bottom-10 right-10 w-32 h-32 border-r-4 border-b-4 border-lime-400 opacity-20"></div>
    </>
  );
};

export default Hero;