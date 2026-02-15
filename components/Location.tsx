
import React from 'react';

const Location: React.FC = () => {
  return (
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="w-full">
          <div className="flex items-center gap-4 mb-2 w-full">
            <i className="fa-solid fa-location-dot text-lime-400 text-2xl"></i>
            <div className="flex items-center flex-grow">
              <div className="h-1.5 w-24 md:w-64 bg-lime-400 rounded-full"></div>
              <div className="h-[2px] flex-grow bg-[#D9D9D9]"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic uppercase">
            NOSSA <span className="text-lime-400">LOCALIZAÇÃO</span>
          </h2>
        </div>
      </div>

      {/* Content Div - Vertically centered */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="grid lg:grid-cols-[1fr_1.8fr] gap-12 items-center w-full">
          <div className="space-y-8">
            <div className="bg-zinc-900 p-8 border-l-4 border-lime-400">
              <h3 className="text-2xl font-bold mb-4 uppercase italic">Onde estamos</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Rua Terêncio Costa Dias, 64<br />
                Parque Santa Isabel<br />
                Sorocaba - SP, 18052-200
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-400">
                <i className="fa-solid fa-clock text-lime-400 w-6"></i>
                <span>Segunda a Sexta: 08:00 - 22:00</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <i className="fa-solid fa-calendar-days text-lime-400 w-6"></i>
                <span>Sábados: 09:00 - 18:00</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <i className="fa-solid fa-phone text-lime-400 w-6"></i>
                <span>(15) 99194-5353</span>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Rua+Terêncio+Costa+Dias,+64,+Sorocaba+SP" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-lime-400 text-black font-black uppercase tracking-widest hover:bg-white transition-colors"
            >
              Como chegar
            </a>
          </div>

          <div className="w-full aspect-square md:aspect-video lg:aspect-video bg-zinc-900 border border-white/10 overflow-hidden relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.6253504856015!2d-47.4907726!3d-23.5101257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c5f532a8740001%3A0xc49666c88820f171!2sR.%20Ter%C3%AAncio%20Costa%20Dias%2C%2064%20-%20Parque%20Santa%20Isabel%2C%20Sorocaba%20-%20SP%2C%2018052-200!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-4 border-lime-400/20 group-hover:border-lime-400/40 transition-colors"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
