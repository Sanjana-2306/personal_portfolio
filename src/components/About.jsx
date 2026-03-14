import React from 'react';
import { motion } from 'framer-motion';
import { User, ShieldCheck, Cpu } from 'lucide-react';
import PhysicsWrapper from './PhysicsWrapper';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-black/30 border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neonPurple to-neonBlue text-glow-purple flex justify-center items-center gap-4">
          <User className="text-neonPurple" size={36} /> SYS.ABOUT_ME
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-panel p-8 rounded-2xl border-l-4 border-neonPurple hover:border-neonBlue transition-colors duration-500">
              <h3 className="text-2xl font-cyber font-bold text-white mb-4 flex items-center gap-3">
                <Cpu className="text-neonBlue" size={24} /> 
                The Narrative
              </h3>
              <p className="text-gray-300 font-body text-lg leading-relaxed mb-4">
                I am a passionate technologist with a unique background blending <span className="text-neonBlue font-bold">Computer Science and Business Systems</span>. This dual perspective allows me to not only architect complex technical solutions but also ensure they align seamlessly with strategic business objectives.
              </p>
              <p className="text-gray-300 font-body text-lg leading-relaxed">
                My primary focus is on building <span className="text-neonGreen font-bold">secure, scalable software</span> that stands up to modern threats while delivering exceptional user experiences.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <PhysicsWrapper sensitivity={10}>
              <div className="glass-panel p-8 rounded-2xl border-r-4 border-neonRed hover:border-neonGreen transition-colors duration-500 shadow-[0_0_20px_rgba(255,0,60,0.1)]">
                <h3 className="text-2xl font-cyber font-bold text-white mb-4 flex items-center gap-3">
                  <ShieldCheck className="text-neonRed" size={24} /> 
                  Security Focus
                </h3>
                <p className="text-gray-300 font-body text-lg leading-relaxed">
                  Security is not an afterthought; it is a foundational pillar of my development philosophy. I have a deep and active interest in <span className="text-neonRed font-bold">OWASP security research</span>, actively exploring vulnerability patterns and developing robust countermeasures.
                </p>
                <div className="mt-6 inline-flex bg-neonRed/10 border border-neonRed/30 px-4 py-2 rounded font-mono text-neonRed text-sm tracking-wide">
                  &gt; STATUS: CONTINUOUS_MONITORING
                </div>
              </div>
            </PhysicsWrapper>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
