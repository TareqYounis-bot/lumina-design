import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
      </main>
      
      {/* Simple Footer for visual balance */}
      <footer className="py-12 text-center text-sm text-slate-400">
        <p>&copy; {new Date().getFullYear()} Lumina Design Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;