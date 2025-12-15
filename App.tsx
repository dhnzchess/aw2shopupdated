import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { EmployeeLogin } from './components/EmployeeLogin';

function App() {
  const [view, setView] = useState<'home' | 'employee'>('home');

  return (
    <div className="min-h-screen bg-aw2-dark text-white font-sans selection:bg-aw2-neonRed selection:text-white">
      {/* Navbar visible on both, or we can hide on login if desired. Keeping it for navigation flexibility */}
      <Navbar onNavigate={setView} />
      
      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <Features />
            <Footer />
          </>
        ) : (
          <EmployeeLogin onBack={() => setView('home')} />
        )}
      </main>
    </div>
  );
}

export default App;