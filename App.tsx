
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Structure from './components/Structure';
import Team from './components/Team';
import Benefits from './components/Benefits';
import Feedbacks from './components/Feedbacks';
import InstagramGrid from './components/InstagramGrid';
import Location from './components/Location';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-lime-400 selection:text-black">
      <Navbar />
      <main>
        {/* Each section is a full viewport height container that centers its children */}
        <section id="home" className="h-screen w-full relative flex flex-col items-center justify-center overflow-hidden">
          <Hero />
        </section>
        
        <section id="estrutura" className="h-screen w-full relative flex flex-col items-center justify-center">
          <Structure />
        </section>

        <section id="equipe" className="h-screen w-full relative flex flex-col items-center justify-center">
          <Team />
        </section>

        <section id="beneficios" className="h-screen w-full relative flex flex-col items-center justify-center overflow-hidden">
          <Benefits />
        </section>

        <section id="feedbacks" className="h-screen w-full relative flex flex-col items-center justify-center">
          <Feedbacks />
        </section>

        <section id="galeria" className="h-screen w-full relative flex flex-col items-center justify-center">
          <InstagramGrid />
        </section>

        <section id="localizacao" className="h-screen w-full relative flex flex-col items-center justify-center">
          <Location />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
