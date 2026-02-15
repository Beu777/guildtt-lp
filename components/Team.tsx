import React from 'react';
import { teamMembers as members } from '../assets/images/team';

const Team: React.FC = () => {
  return (
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="w-full">
          <div className="flex items-center gap-4 mb-2 w-full">
            <i className="fa-solid fa-users text-lime-400 text-2xl"></i>
            <div className="flex items-center flex-grow">
              <div className="h-1.5 w-24 md:w-64 bg-lime-400 rounded-full"></div>
              <div className="h-[2px] flex-grow bg-[#D9D9D9]"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic uppercase">
            EQUIPE <span className="text-lime-400">TÉCNICA</span>
          </h2>
        </div>
      </div>

      {/* Content Div - Vertically and Horizontally centered */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className={`flex flex-wrap justify-center items-center gap-8 w-full ${members.length <= 3 ? 'max-w-5xl' : 'max-w-7xl'}`}>
          {members.map((member) => (
            <div 
              key={member.id} 
              className="relative group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[350px]"
            >
              <div className="border-l-4 border-lime-400 bg-zinc-900 p-1 overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      // Fallback for preview if local files are missing
                      (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=400&sig=${member.id}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h4 className="text-2xl font-black italic text-lime-400 mb-1">{member.name}</h4>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-3">{member.role}</p>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                      {member.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -inset-0.5 border border-lime-400/0 group-hover:border-lime-400/30 transition-all duration-500 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;