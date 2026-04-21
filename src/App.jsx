import React from 'react';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import SystemArchitecture from './components/SystemArchitecture';
import Skills from './components/Skills';
import Insights from './components/Insights';
import Timeline from './components/Timeline';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-background text-textMain selection:bg-primary/30">
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-surfaceHover">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="font-bold text-xl tracking-tight">SD<span className="text-primary">.</span></span>
            <div className="hidden md:flex space-x-8">
              <a href="#case-studies" className="text-sm font-medium text-textMuted hover:text-textMain transition-colors">Case Studies</a>
              <a href="#architecture" className="text-sm font-medium text-textMuted hover:text-textMain transition-colors">Architecture</a>
              <a href="#skills" className="text-sm font-medium text-textMuted hover:text-textMain transition-colors">Skills</a>
              <a href="#insights" className="text-sm font-medium text-textMuted hover:text-textMain transition-colors">Insights</a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <CaseStudies />
        <SystemArchitecture />
        <Skills />
        <Insights />
        <Timeline />
        <Contact />
      </main>

      <footer className="bg-surface py-8 text-center text-textMuted text-sm">
        <p>© {new Date().getFullYear()} Sumit Patnaik. Built for scale.</p>
      </footer>
    </div>
  );
}

export default App;
