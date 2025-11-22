import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { CurriculumSection } from './components/CurriculumSection';

const App: React.FC = () => {
  const [showCurriculum, setShowCurriculum] = useState(false);

  return (
    <main className="antialiased font-sans selection:bg-brand-gold selection:text-slate-900">
      {!showCurriculum ? (
        <>
          <HeroSection onRegister={() => {
             setShowCurriculum(true);
             window.scrollTo({ top: 0, behavior: 'smooth' });
          }} />
          <ProblemSection />
          <SolutionSection />
        </>
      ) : (
        <CurriculumSection />
      )}
      
      <footer className="bg-black py-8 text-center text-slate-600 text-sm">
        <p>© 2024 CEO Junior. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
};

export default App;
