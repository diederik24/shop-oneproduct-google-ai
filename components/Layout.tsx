import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Gamepad2 } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import GameModal from './GameModal';

const Layout: React.FC = () => {
  const [isGameOpen, setIsGameOpen] = useState(false);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      
      {/* Floating Game Button */}
      <button 
        onClick={() => setIsGameOpen(true)}
        className="fixed bottom-6 right-6 z-30 bg-gray-900 text-white p-4 rounded-full shadow-2xl hover:bg-accent transition-all duration-300 hover:scale-110 group border-2 border-white/20 animate-pulse-slow"
        aria-label="Speel Game"
      >
        <Gamepad2 size={24} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white">WIN!</span>
      </button>

      <GameModal isOpen={isGameOpen} onClose={() => setIsGameOpen(false)} />
    </>
  );
};

export default Layout;
