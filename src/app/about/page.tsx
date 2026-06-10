'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Target, Compass, Award, Users, BookOpen } from 'lucide-react';

export default function AboutPage() {
  const coreValues = [
    { icon: Shield, title: 'Absolute Confidentiality', desc: 'Protected by Non-Disclosure Agreements. Your code and research data will never be published or shared.' },
    { icon: Target, title: 'Bespoke Customization', desc: 'We do not build generic template code. Every API, math model, and LaTeX thesis structure is written from scratch.' },
    { icon: Compass, title: 'Academic Integrity', desc: 'We offer step-by-step documentation and explanation guides so you understand the logic behind your systems.' }
  ];

  const team = [
    { name: 'Dr. Haris K.', role: 'Chief Technical Advisor & Founder', bio: 'Holds a Ph.D. in Computer Science with 8+ years guiding full-stack developments and machine learning deployments.', credentials: 'Ph.D. CS' },
    { name: 'Sarah Ahmed', role: 'Lead Data Analytics Consultant', bio: 'Expert in statistical modeling, R/Python pipelines, and visual telemetry dashboard deployments.', credentials: 'M.Sc. Statistics' },
    { name: 'Liam Sterling', role: 'Principal Software Engineer', bio: 'Specializes in high-performance REST APIs, cloud integrations, and Next.js SaaS system architectures.', credentials: 'B.Sc. Software Eng.' }
  ];

  return (
    <div className="min-h-screen py-16 relative">
      <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Who We Are
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Our Mission & <span className="text-gradient-gold">Vision</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            At HK Consultancy, we serve as the analytical and engineering bridge, helping scholars, startups, and founders execute challenging technical requirements.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-24">
          <div className="glass p-8 md:p-12 rounded-3xl border-white/5 relative overflow-hidden">
            <span className="text-xs text-amber-500 tracking-widest uppercase font-bold block mb-4">OUR MISSION</span>
            <h2 className="text-white font-heading text-2xl font-bold mb-4">Simplifying Technical Execution</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Our mission is to eliminate the stress of implementation. We provide rigorous, clean, and well-commented source code alongside scientific methodology support to ensure you succeed in your defense or product launch.
            </p>
            <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center rounded-xl">
              <Target className="w-6 h-6" />
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-3xl border-white/5 relative overflow-hidden">
            <span className="text-xs text-blue-400 tracking-widest uppercase font-bold block mb-4">OUR VISION</span>
            <h2 className="text-white font-heading text-2xl font-bold mb-4">Pioneering Custom Consulting</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              We envision a consulting landscape where technical execution is backed by strict academic clarity. We strive to be the top-ranked freelancing agency for advanced AI integration, data science modeling, and project walkthroughs.
            </p>
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center rounded-xl">
              <Compass className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24 border-y border-white/5 py-12 bg-[#030610]/20">
          {[
            { label: 'Completed Deliveries', val: '100+' },
            { label: 'Client Satisfaction', val: '97%' },
            { label: 'Ph.D. / M.Sc. Advisors', val: '15+' },
            { label: 'Active Service Years', val: '3+' }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="block text-3xl font-bold font-heading text-white mb-2 bg-gradient-to-r from-white to-amber-500 bg-clip-text text-transparent">
                {stat.val}
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <h2 className="text-white font-heading text-3xl font-bold mb-12 text-center">Our Core Operating Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="glass p-8 rounded-2xl border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 text-amber-500 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-white font-heading text-lg font-bold mb-3">{val.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Members */}
        <div>
          <h2 className="text-white font-heading text-3xl font-bold mb-12 text-center">Meet Our Academic & Tech Advisors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="glass p-8 rounded-2xl border-white/5 relative overflow-hidden group hover:border-blue-500/10 transition-colors">
                <span className="absolute top-6 right-6 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded">
                  {member.credentials}
                </span>
                <h3 className="text-white font-heading text-lg font-bold mb-1">{member.name}</h3>
                <span className="text-amber-500 text-xs font-semibold block mb-4">{member.role}</span>
                <p className="text-slate-400 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
