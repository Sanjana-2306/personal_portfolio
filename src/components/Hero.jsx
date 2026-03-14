import React from 'react';
import { motion } from 'framer-motion';
import { Download, Terminal, ChevronRight } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import PhysicsWrapper from './PhysicsWrapper';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="container mx-auto px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-neonBlue/10 border border-neonBlue/30 px-4 py-2 rounded-full font-mono text-neonBlue text-sm">
            <Terminal size={14} />
            <span>SYSTEM_READY :: ARCHITECT_ONLINE</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-cyber font-bold tracking-tight">
            SANJANA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple text-glow-blue">SUGUMAR</span>
          </h1>
          
          <div className="text-xl md:text-2xl font-mono text-gray-400 min-h-[60px]">
            <TypeAnimation
              sequence={[
                'Computer Science & Business Systems Student',
                2000,
                'Full-Stack Java Developer',
                2000,
                'Cybersecurity Researcher (BREXIA)',
                2000,
                'AI/ML & Cloud Enthusiast',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>
          
          <p className="max-w-xl text-gray-400 font-body text-lg">
            Engineering robust Java applications, immersive React platforms, and secure infrastructure. Bridging the gap between creative web technologies and uncompromising cybersecurity principles.
          </p>

          <div className="pt-6 flex flex-wrap gap-4">
            <a 
              href="/sanjana_resume.pdf" 
              download
              className="bg-neonBlue/20 text-neonBlue border border-neonBlue px-6 py-3 rounded-lg font-mono font-bold hover:bg-neonBlue hover:text-darkBg transition-all flex items-center gap-2 group shadow-[0_0_15px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]"
            >
              <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
              Download Resume
            </a>
            <a 
              href="#contact" 
              className="bg-neonPurple/20 text-neonPurple border border-neonPurple px-6 py-3 rounded-lg font-mono font-bold hover:bg-neonPurple hover:text-darkBg transition-all flex items-center gap-2 group shadow-[0_0_15px_rgba(176,38,255,0.2)] hover:shadow-[0_0_30px_rgba(176,38,255,0.6)]"
            >
              Hire Me
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Profile Picture Area */}
        <PhysicsWrapper sensitivity={25} className="flex justify-center items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative orbit vectors */}
            <div className="absolute -inset-8 border border-neonBlue/30 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute -inset-12 border border-neonRed/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            
            <motion.div 
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-neonBlue/50 shadow-[0_0_50px_rgba(0,240,255,0.2)] group"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <img 
                src="/sanjana_profile.jpg"
                alt="Sanjana Sugumar"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 relative z-10"
              />
              
              {/* Scanline / Glitch Overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-full h-full bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px]" />
                <div className="absolute top-0 left-0 w-full h-[2px] bg-neonBlue animate-[translateY_2s_ease-in-out_infinite]" />
              </div>
            </motion.div>
          </motion.div>
        </PhysicsWrapper>
      </div>
    </section>
  );
}
