import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, TerminalSquare, Layout, Database, CloudSnow, 
  GitBranch, ShieldAlert, BrainCircuit, LineChart, Server, Flame, Globe, Terminal, FileCode2
} from 'lucide-react';
import PhysicsWrapper from './PhysicsWrapper';

const skills = [
  {
    category: "Programming",
    items: [
      { name: "Java", level: "Expert", icon: <TerminalSquare size={24} />, color: "text-neonRed" },
      { name: "Python", level: "Advanced", icon: <Terminal size={24} />, color: "text-neonBlue" }
    ]
  },
  {
    category: "Web & Database",
    items: [
      { name: "React", level: "Advanced", icon: <Layout size={24} />, color: "text-neonBlue" },
      { name: "JavaScript", level: "Advanced", icon: <Code2 size={24} />, color: "text-yellow-400" },
      { name: "HTML5 & CSS3", level: "Advanced", icon: <FileCode2 size={24} />, color: "text-orange-400" },
      { name: "MySQL", level: "Advanced", icon: <Database size={24} />, color: "text-blue-400" }
    ]
  },
  {
    category: "Cloud & Tools",
    items: [
      { name: "Firebase", level: "Advanced", icon: <Flame size={24} />, color: "text-yellow-500" },
      { name: "Oracle Cloud (OCI)", level: "Advanced", icon: <CloudSnow size={24} />, color: "text-red-500" },
      { name: "Linux", level: "Advanced", icon: <Terminal size={24} />, color: "text-gray-300" },
      { name: "Git", level: "Advanced", icon: <GitBranch size={24} />, color: "text-orange-500" },
      { name: "ServiceNow", level: "Intermediate", icon: <Server size={24} />, color: "text-green-500" }
    ]
  },
  {
    category: "Specialties",
    items: [
      { name: "AI / ML", level: "Focus", icon: <BrainCircuit size={24} />, color: "text-neonPurple" },
      { name: "Cybersecurity (OWASP)", level: "Focus", icon: <ShieldAlert size={24} />, color: "text-neonRed" },
      { name: "Data Breach Analysis", level: "Focus", icon: <LineChart size={24} />, color: "text-neonGreen" }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

export default function SkillsGrid() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-white text-glow-blue">
          SYS.CAPABILITIES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((category, idx) => (
            <motion.div 
              key={idx}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="glass-panel p-6 border-t-4 border-t-neonBlue hover:border-t-neonRed transition-colors duration-500"
            >
              <h3 className="text-xl font-mono font-bold mb-6 text-gray-300 border-b border-gray-700 pb-2">
                &gt; {category.category}_
              </h3>
              
              <div className="space-y-4">
                {category.items.map((skill, sIdx) => (
                  <PhysicsWrapper key={sIdx} sensitivity={5}>
                    <motion.div 
                      variants={itemVariants}
                      className="flex items-center space-x-4 group cursor-crosshair"
                    >
                      <div className={`p-2 bg-black/40 rounded-lg border border-white/5 group-hover:border-white/20 transition-all ${skill.color}`}>
                        {skill.icon}
                      </div>
                      <div>
                        <p className="font-bold text-gray-200 group-hover:text-white transition-colors">{skill.name}</p>
                        <p className="text-xs font-mono text-neonBlue/70">{skill.level}</p>
                      </div>
                    </motion.div>
                  </PhysicsWrapper>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neonBlue/5 rounded-full blur-[120px] pointer-events-none -z-10" />
    </section>
  );
}
