import React from 'react';
import { Download, Mail, Github, Linkedin, Smartphone } from 'lucide-react';
import PhysicsWrapper from './PhysicsWrapper';

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-32 py-16 border-t border-white/10 overflow-hidden bg-black/50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          
          <div className="text-center md:text-left space-y-4">
            <h2 className="text-3xl font-cyber font-bold text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonGreen text-glow-blue">
              SECURE_COMMS
            </h2>
            <p className="text-gray-400 font-mono">Initiate handshake protocol.</p>
            
            <div className="flex flex-col gap-2 pt-4 font-mono text-sm">
              <a href="mailto:sanjanasugumar23@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-neonBlue transition-colors group">
                <Mail size={18} className="group-hover:text-neonBlue" />
                sanjanasugumar23@gmail.com
              </a>
              <a href="tel:+918637491550" className="flex items-center gap-3 text-gray-300 hover:text-neonGreen transition-colors group">
                <Smartphone size={18} className="group-hover:text-neonGreen" />
                +91 8637491550
              </a>
              <a href="https://linkedin.com/in/sanjanasugumar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-neonBlue transition-colors group">
                <Linkedin size={18} className="group-hover:text-neonBlue" />
                linkedin.com/in/sanjanasugumar
              </a>
              <a href="https://github.com/Sanjana-2306" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-neonPurple transition-colors group">
                <Github size={18} className="group-hover:text-neonPurple" />
                github.com/Sanjana-2306
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-6">
            <PhysicsWrapper sensitivity={10}>
              <a 
                href="/Sanjana_Sugumar_Resume.pdf" 
                download
                className="bg-neonRed/20 hover:bg-neonRed/40 text-white border border-neonRed px-8 py-4 rounded-xl font-mono font-bold transition-all shadow-[0_0_15px_rgba(255,0,60,0.3)] hover:shadow-[0_0_30px_rgba(255,0,60,0.8)] flex items-center gap-3"
              >
                <Download size={20} />
                DECRYPT_RESUME.PDF
              </a>
            </PhysicsWrapper>

            <div className="flex space-x-6">
              <a href="https://linkedin.com/in/sanjanasugumar" target="_blank" rel="noopener noreferrer" className="p-3 glass-panel hover:bg-neonBlue/20 text-gray-400 hover:text-neonBlue transition-all">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com/Sanjana-2306" target="_blank" rel="noopener noreferrer" className="p-3 glass-panel hover:bg-neonPurple/20 text-gray-400 hover:text-neonPurple transition-all">
                <Github size={24} />
              </a>
            </div>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 text-center font-mono text-xs text-gray-600">
          <p>© {new Date().getFullYear()} SANJANA SUGUMAR. ALL SYSTEMS SECURED.</p>
        </div>
      </div>
    </footer>
  );
}
