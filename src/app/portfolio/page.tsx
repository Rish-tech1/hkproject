'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code, BarChart2, BookOpen, Brain, Sparkles } from 'lucide-react';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'ai' | 'analytics' | 'research'>('all');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'ai', name: 'AI & ML' },
    { id: 'analytics', name: 'Data Analytics' },
    { id: 'research', name: 'Research Projects' }
  ];

  const projects = [
    {
      title: 'EduTrack - Academic Portal',
      category: 'web',
      icon: Code,
      desc: 'A complete multi-role SaaS system for student attendance tracking, scheduling, and document sharing.',
      tech: ['React.js', 'Next.js', 'Node.js', 'MongoDB', 'TailwindCSS'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      title: 'SmartRAG Document Intelligence',
      category: 'ai',
      icon: Brain,
      desc: 'Retrieval Augmented Generation chatbot allowing researchers to upload PDF archives and fetch exact source citations.',
      tech: ['Python', 'OpenAI API', 'LangChain', 'Pinecone', 'Next.js'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      title: 'COVID-19 Predictive Telemetry',
      category: 'analytics',
      icon: BarChart2,
      desc: 'Interactive mathematical visualization dashboard parsing global cases datasets and modeling infection curves.',
      tech: ['Python', 'Pandas', 'Plotly Streamlit', 'SciPy'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      title: 'Neural Stock Forecaster',
      category: 'ai',
      icon: Brain,
      desc: 'LSTM Neural Network trained to predict stock volatility patterns using historical API feeds.',
      tech: ['Python', 'TensorFlow', 'Keras', 'Yahoo Finance API'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      title: 'Smart IoT Home Assistant',
      category: 'web',
      icon: Code,
      desc: 'A full-stack dashboard communicating with Raspberry Pi telemetries to manage home lighting systems.',
      tech: ['React.js', 'WebSockets', 'Express', 'MongoDB', 'CSS3'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      title: 'Autonomous Navigation Thesis',
      category: 'research',
      icon: BookOpen,
      desc: 'Academic research support project modeling pathfinders in virtual obstacles environments.',
      tech: ['Python', 'Matplotlib', 'A* Algorithm', 'LaTeX Paper'],
      liveLink: '#',
      githubLink: '#'
    }
  ];

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen py-16 relative">
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Completed Deployments
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Project <span className="text-gradient-blue">Showcase</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Browse a selection of software architectures, data visualization dashboards, and academic systems completed for clients.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const Icon = project.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.title}
                  className="glass rounded-2xl overflow-hidden border-white/5 hover:border-blue-500/20 transition-all duration-300 flex flex-col group"
                >
                  {/* Decorative Banner */}
                  <div className="h-36 bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center relative border-b border-white/5">
                    <div className="absolute inset-0 bg-radial-glow opacity-30" />
                    <Icon className="w-12 h-12 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-xs text-amber-500 uppercase tracking-widest font-semibold block mb-2">
                        {project.category === 'web' ? 'Web Dev' : project.category === 'ai' ? 'AI & ML' : project.category === 'analytics' ? 'Analytics' : 'Research'}
                      </span>
                      <h3 className="text-white font-heading text-lg font-bold mb-3">{project.title}</h3>
                      <p className="text-slate-400 text-xs leading-relaxed mb-6">{project.desc}</p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((t) => (
                          <span key={t} className="px-2 py-1 bg-slate-900/80 border border-white/5 text-slate-500 text-[10px] font-semibold rounded">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex justify-between items-center border-t border-white/5 pt-4">
                        <a href={project.liveLink} className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                        <a href={project.githubLink} className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          GitHub Link
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
