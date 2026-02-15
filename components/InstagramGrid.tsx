
import React from 'react';

const InstagramGrid: React.FC = () => {
  const images = [
    "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1611082103901-1e944111352d?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="w-full">
          <div className="flex items-center gap-4 mb-2 w-full">
            <i className="fa-brands fa-instagram text-lime-400 text-2xl"></i>
            <div className="flex items-center flex-grow">
              <div className="h-1.5 w-24 md:w-64 bg-lime-400 rounded-full"></div>
              <div className="h-[2px] flex-grow bg-[#D9D9D9]"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
            NOSSO <span className="text-lime-400">#INSTAGRAM</span>
          </h2>
        </div>
      </div>

      {/* Content Div - Vertically centered */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 w-full max-w-5xl mx-auto">
          {images.map((img, i) => (
            <div key={i} className="aspect-square relative group cursor-pointer overflow-hidden bg-zinc-800">
              <img 
                src={img} 
                alt={`Instagram post ${i}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-lime-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <i className="fa-brands fa-instagram text-white text-xl"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InstagramGrid;
