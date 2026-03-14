import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import SkillsGrid from './components/SkillsGrid';
import Footer from './components/Footer';
import Projects from './components/Projects';
import CustomCursor from './components/CustomCursor';
import Experience from './components/Experience';

function App() {
  return (
    <div className="min-h-screen selection:bg-neonRed selection:text-white">
      <CustomCursor />
      
      {/* Navigation - Minimal fixed nav */}
      <nav className="fixed top-0 left-0 w-full z-50 glass-panel !border-x-0 !border-t-0 !rounded-none p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="font-cyber font-bold text-xl tracking-widest text-white text-glow-blue cursor-pointer">
            S.S_
          </div>
          <div className="hidden md:flex gap-6 font-mono text-sm text-gray-300">
            <a href="#about" className="hover:text-neonPurple transition-colors">&gt; ABOUT</a>
            <a href="#skills" className="hover:text-neonBlue transition-colors">&gt; SKILLS</a>
            <a href="#projects" className="hover:text-neonRed transition-colors">&gt; LABS</a>
            <a href="#experience" className="hover:text-neonPurple transition-colors">&gt; EXPERIENCE</a>
            <a href="#contact" className="hover:text-neonGreen transition-colors">&gt; CONTACT</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <SkillsGrid />
        
        <Projects />
        <Experience />
      </main>

      <Footer />
    </div>
  );
}

export default App;
