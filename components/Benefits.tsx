
import React from 'react';

// Benefits component providing a grid of training advantages
const Benefits: React.FC = () => {
  const benefitsList = [
    {
      title: "Performance",
      description: "Treinamento focado em técnica e agilidade para competidores de todos os níveis.",
      icon: "fa-solid fa-bolt"
    },
    {
      title: "Saúde e Foco",
      description: "Melhore sua coordenação motora, reflexos e concentração através do esporte.",
      icon: "fa-solid fa-heart-pulse"
    },
    {
      title: "Comunidade",
      description: "Faça parte de um ambiente motivador e compartilhe experiências com outros apaixonados.",
      icon: "fa-solid fa-people-group"
    },
    {
      title: "Estrutura",
      description: "Mesas profissionais e piso especial para garantir o melhor desempenho nos treinos.",
      icon: "fa-solid fa-building"
    },
    {
      title: "Coordenação",
      description: "Refine seus reflexos e a sincronia entre olhos e mãos em alta velocidade.",
      icon: "fa-solid fa-person-running"
    },
    {
      title: "Estratégia",
      description: "Desenvolva raciocínio rápido e leitura de jogo em cada ponto disputado.",
      icon: "fa-solid fa-brain"
    },
    {
      title: "Longevidade",
      description: "Pratique um esporte que mantém seu corpo e mente ativos por toda a vida.",
      icon: "fa-solid fa-hourglass-half"
    },
    {
      title: "Disciplina",
      description: "Fortaleça sua mentalidade através da consistência e superação de limites.",
      icon: "fa-solid fa-shield-halved"
    }
  ];

  return (
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header */}
      <div className="w-full text-center md:text-left">
        <div className="flex items-center gap-4 mb-2 justify-center md:justify-start w-full">
          <i className="fa-solid fa-medal text-lime-400 text-xl md:text-2xl"></i>
          <div className="flex items-center flex-grow">
            <div className="h-1.5 w-24 md:w-64 bg-lime-400 rounded-full"></div>
            <div className="h-[2px] flex-grow bg-[#D9D9D9]"></div>
          </div>
        </div>
        <h2 className="text-3xl md:text-5xl font-black italic uppercase">
          NOSSOS <span className="text-lime-400">BENEFÍCIOS</span>
        </h2>
      </div>

      {/* Content Div - Vertically centered in the remaining height */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
          {benefitsList.map((benefit, i) => (
            <div 
              key={i} 
              className="p-5 md:p-8 bg-zinc-900 border border-white/5 hover:border-lime-400/50 transition-all group relative overflow-hidden flex flex-col items-center justify-center text-center min-h-[160px] md:min-h-[220px]"
            >
              {/* Decorative accent top-right */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-lime-400/5 -translate-y-6 translate-x-6 rotate-45 group-hover:bg-lime-400/10 transition-colors"></div>
              
              <i className={`${benefit.icon} text-lime-400 text-2xl md:text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}></i>
              <h4 className="text-sm md:text-lg font-bold mb-2 uppercase italic tracking-tighter text-white group-hover:text-lime-400 transition-colors">
                {benefit.title}
              </h4>
              <p className="text-gray-400 text-[10px] md:text-xs leading-tight md:leading-relaxed max-w-[200px]">
                {benefit.description}
              </p>
              
              {/* Interactive bottom line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-lime-400 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
