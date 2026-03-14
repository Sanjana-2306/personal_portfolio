import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Handshake, HeartPulse, CalendarDays, ExternalLink, Code, Activity } from 'lucide-react';
import PhysicsWrapper from './PhysicsWrapper';

const projects = [
  {
    id: 'brexia',
    title: 'BREXIA',
    subtitle: 'Data Breach Exposure Analysis',
    icon: <Shield size={28} className="text-neonRed" />,
    themeColor: 'neonRed',
    description: 'A "Security Lab" interface. Highlight Java-based logic and research on OWASP Juice Shop.',
    tech: ['Java', 'OWASP', 'Spring Boot', 'MySQL'],
    details: 'BREXIA performs deep vulnerability scanning and exposure analysis, leveraging Java backends combined with intelligent heuristics based on OWASP top 10.',
  },
  {
    id: 'safehands',
    title: 'SafeHands',
    subtitle: 'Local Help-on-Demand',
    icon: <Handshake size={28} className="text-neonBlue" />,
    themeColor: 'neonBlue',
    description: 'A "Service Dashboard" featuring Firebase and React.',
    tech: ['React', 'Firebase', 'Tailwind', 'Node.js'],
    details: 'Verified local workforce governance platform. Connects households with verified workers using a trust enforcement engine and Firebase real-time db.',
  },
  {
    id: 'medmat',
    title: 'MEDMAT',
    subtitle: 'Medication Management',
    icon: <HeartPulse size={28} className="text-neonGreen" />,
    themeColor: 'neonGreen',
    description: 'A "Telemedicine Portal" showcasing full-stack web development.',
    tech: ['React', 'PostgreSQL', 'Express', 'WebRTC'],
    details: 'Comprehensive telemedicine platform featuring medication tracking, virtual consultations, and a highly accessible, user-centric interface.',
  },
  {
    id: 'eventgenie',
    title: 'Event Genie',
    subtitle: 'Event Planner',
    icon: <CalendarDays size={28} className="text-neonPurple" />,
    themeColor: 'neonPurple',
    description: 'An "Event Lab" module demonstrating complex scheduling and conflict-resolution logic.',
    tech: ['Java', 'React', 'MongoDB', 'AWS/OCI'],
    details: 'Advanced scheduling platform that automatically resolves resource allocation conflicts leveraging graph-based logic and predictive constraint solving.',
  }
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 border-b border-gray-800 pb-6">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold text-transparent bg-clip-text bg-gradient-to-r from-neonRed to-neonPurple text-glow-red flex items-center gap-4">
            <Activity className="text-neonRed" size={36} /> PROJECT_LABS
          </h2>
          <p className="font-mono text-gray-500 hidden md:block">04_AUTHORIZED_MODULES</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[500px]">
          
          {/* Project Navigation (Left Pane) */}
          <div className="lg:col-span-4 space-y-4">
            {projects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => setActiveProject(proj)}
                className={`w-full text-left p-6 rounded-xl border transition-all duration-300 font-mono flex items-center justify-between group
                  ${activeProject.id === proj.id 
                    ? `bg-${proj.themeColor}/10 border-${proj.themeColor} shadow-[0_0_20px_rgba(var(--${proj.themeColor}),0.2)]` 
                    : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10'
                  }`}
              >
                <div>
                  <h3 className={`font-bold text-lg ${activeProject.id === proj.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                    {proj.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{proj.subtitle}</p>
                </div>
                <div className={`p-2 rounded-lg bg-black/50 ${activeProject.id === proj.id ? 'scale-110' : ''} transition-transform`}>
                  {proj.icon}
                </div>
              </button>
            ))}
          </div>

          {/* Project Details (Right Pane - Interactive Monitor Style) */}
          <div className="lg:col-span-8 glass-panel p-1 rounded-2xl relative overflow-hidden flex flex-col">
            {/* Monitor Header */}
            <div className="bg-black/60 p-3 rounded-t-xl border-b border-white/10 flex items-center justify-between font-mono text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Code size={14} className="text-neonBlue" />
                <span>TERMINAL :: {activeProject.id.toUpperCase()}_LAB</span>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
            </div>

            {/* Monitor Content */}
            <div className="bg-[#050810] flex-1 p-8 rounded-b-xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col"
                >
                  <div className="mb-8">
                    <h3 className={`text-3xl font-cyber font-bold mb-2 text-glow-${activeProject.themeColor.replace('neon', '').toLowerCase()}`}>
                      {activeProject.title}
                    </h3>
                    <p className="text-gray-400 font-mono">{activeProject.description}</p>
                  </div>

                  <div className="flex-1">
                    <h4 className="font-mono text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-2">
                      <span className={`text-${activeProject.themeColor}`}>&gt;</span> _SYSTEM_ARCHITECTURE
                    </h4>
                    <p className="text-gray-300 leading-relaxed font-body">
                      {activeProject.details}
                    </p>
                    
                    <div className="mt-8 flex flex-wrap gap-3">
                      {activeProject.tech.map((tech, idx) => (
                        <PhysicsWrapper key={idx} sensitivity={5}>
                          <span className="px-4 py-2 border border-white/20 rounded-md font-mono text-sm inline-flex items-center bg-white/5 cursor-default hover:border-white/50 transition-colors">
                            {tech}
                          </span>
                        </PhysicsWrapper>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                    <button className="flex items-center gap-2 font-mono text-sm px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors group">
                      LAUNCH_MODULE <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
