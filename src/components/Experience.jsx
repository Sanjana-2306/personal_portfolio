import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: "Python Intern",
    company: "InternPE",
    duration: "1 Month",
    details: [
      "Gained hands-on experience with Python fundamentals.",
      "Worked on problem-solving and developed mini-projects.",
      "Improved debugging skills."
    ],
    color: "neonBlue"
  },
  {
    id: 2,
    role: "Web Development Intern",
    company: "Prodigy InfoTech",
    duration: "1 Month",
    details: [
      "Focused on creating and styling web pages using HTML, CSS, and JavaScript.",
      "Ensured responsive design and cross-browser compatibility."
    ],
    color: "neonGreen"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple text-glow-blue flex justify-center items-center gap-4">
          <Briefcase className="text-neonBlue" size={36} /> SYS.EXPERIENCE
        </h2>

        <div className="space-y-12 relative">
          {/* Vertical Track line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-[linear-gradient(to_bottom,rgba(0,240,255,0.5),rgba(176,38,255,0.5))]" />

          {experiences.map((exp, idx) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative pl-12 md:pl-24"
            >
              {/* Timeline dot */}
              <div className={`absolute left-[11px] md:left-[27px] top-6 w-3 h-3 rounded-full bg-${exp.color} shadow-[0_0_15px_var(--color-${exp.color})]`} />
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-6 md:p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(var(--color-${exp.color}),0.2)] border border-white/5 hover:border-${exp.color}/30"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h3 className={`text-2xl font-cyber font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 group-hover:from-${exp.color} group-hover:to-white transition-colors`}>
                      {exp.role}
                    </h3>
                    <p className={`text-xl font-mono mt-1 text-gray-400 group-hover:text-${exp.color} transition-colors`}>{exp.company}</p>
                  </div>
                  <div className={`px-4 py-2 rounded-full border border-${exp.color}/30 bg-${exp.color}/10 text-${exp.color} text-sm font-mono flex items-center gap-2 whitespace-nowrap glow-pulse-${exp.color}`}>
                    <Calendar size={14} />
                    {exp.duration}
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-3 text-gray-300 font-body">
                      <ChevronRight size={18} className={`text-${exp.color} mt-1 shrink-0`} />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-neonPurple/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
