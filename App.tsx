import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BenefitsGrid from './components/BenefitsGrid';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 selection:bg-brand-purple selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <BenefitsGrid />
      </main>
      <Footer />
    </div>
  );
};

export default App;