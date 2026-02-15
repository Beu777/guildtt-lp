
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Mensagem enviada por ${form.name}! Em breve entraremos em contato.`);
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header - Top */}
      <div className="w-full flex items-center gap-4 mb-12">
        <div className="h-[1px] w-16 bg-lime-400"></div>
        <h2 className="text-4xl md:text-5xl font-black italic uppercase">
          ENTRE EM <span className="text-lime-400">CONTATO</span>
          <i className="fa-solid fa-phone text-lime-400 ml-6 text-3xl"></i>
        </h2>
      </div>

      {/* Content Div - Vertically centered */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-start w-full">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=800" 
              alt="Table tennis player" 
              className="w-full h-[400px] md:h-[500px] object-cover border-l-8 border-lime-400 grayscale opacity-60"
            />
            <div className="absolute -bottom-8 -right-8 p-8 bg-zinc-900 border border-white/10 hidden md:block">
              <p className="text-lime-400 font-bold uppercase tracking-widest text-sm mb-2">Localização</p>
              <p className="text-white font-semibold">Rua Terêncio Costa Dias, 64<br />Sorocaba - SP</p>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 md:p-12 border border-white/5">
            <h3 className="text-2xl font-bold mb-2">Agende uma aula experimental</h3>
            <p className="text-gray-400 mb-8 text-sm">Preencha os campos abaixo e entraremos em contato o mais rápido possível.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase font-black tracking-widest text-gray-500 mb-2">Nome</label>
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  placeholder="Seu nome completo"
                  className="w-full bg-black border-b border-white/20 p-3 text-white focus:border-lime-400 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-black tracking-widest text-gray-500 mb-2">Telefone</label>
                <input 
                  type="tel" 
                  required
                  value={form.phone}
                  onChange={(e) => setForm({...form, phone: e.target.value})}
                  placeholder="(15) 99999-9999"
                  className="w-full bg-black border-b border-white/20 p-3 text-white focus:border-lime-400 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-black tracking-widest text-gray-500 mb-2">Sua Mensagem</label>
                <textarea 
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                  placeholder="Como podemos te ajudar?"
                  className="w-full bg-black border-b border-white/20 p-3 text-white focus:border-lime-400 outline-none transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-lime-400 text-black font-black uppercase tracking-widest hover:bg-white transition-colors"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
