'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Code, BarChart2, BookOpen, Brain, Target, FileText, 
  ShieldCheck, Clock, Award, Users, ArrowUpRight, CheckCircle2, ChevronRight
} from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  } as const;

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  } as const;

  const services = [
    {
      title: 'Programming & Development',
      icon: Code,
      desc: 'SaaS products, web systems, custom APIs, and backend frameworks built with precision.',
      href: '/services#programming'
    },
    {
      title: 'Data Analysis & Viz',
      icon: BarChart2,
      desc: 'Business intelligence telemetry, statistical pipelines, and interactive web dashboards.',
      href: '/services#data-analysis'
    },
    {
      title: 'Research & Academics',
      icon: BookOpen,
      desc: 'Methodology formatting, thesis structuring guides, and bibliographic references compiler.',
      href: '/services#research'
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      desc: 'LLM agents, retrieval pipelines (RAG), computer vision, and forecasting structures.',
      href: '/services#ai-ml'
    },
    {
      title: 'Bespoke Custom Solutions',
      icon: Target,
      desc: 'Hardware scripts, cloud migrations, and workflow automations built strictly for you.',
      href: '/services#custom'
    },
    {
      title: 'Guidance & Documentation',
      icon: FileText,
      desc: 'SRS specifications, UML structural diagrams, setup guides, and project walkthroughs.',
      href: '/services#documentation'
    }
  ];

  const steps = [
    { number: '01', title: 'Requirement Analysis', desc: 'We examine your project targets and outline details.' },
    { number: '02', title: 'Architecture & Mockups', desc: 'We build visual wireframes and detail code dependencies.' },
    { number: '03', title: 'Sprint Development', desc: 'We compile code in iterative milestones with regular drafts.' },
    { number: '04', title: 'Walkthrough Handover', desc: 'We deliver documentation and record deployment tutorials.' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-amber-500/3 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 md:pt-28 md:pb-36 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >
            <motion.span 
              variants={itemVariants} 
              className="inline-block text-amber-500 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1.5 rounded-full mb-6"
            >
              Transforming Ideas into Digital Success
            </motion.span>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white tracking-tight leading-[1.1] mb-6"
            >
              Delivering Excellence in <br />
              <span className="text-gradient-blue">Technical Consultancy, Research, and Digital Solutions</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-400 max-w-2xl font-medium leading-relaxed mb-10"
            >
              Expert development, AI solutions, data analytics, research support, and custom consulting tailored to your needs. We guide students, founders, and startups through complex technical executions.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <Link 
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 flex items-center gap-2"
              >
                Get Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/contact?type=quote"
                className="px-8 py-4 bg-slate-900 border border-white/5 hover:bg-slate-800/80 text-white rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5"
              >
                Request a Quote
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By / Tech Stacks */}
      <section className="py-12 border-y border-white/5 bg-[#030610]/40 backdrop-blur-sm overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-6">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Technologies We Integrate & Build With</p>
        </div>
        
        {/* Infinite Moving Marquee */}
        <div className="marquee-container opacity-65 hover:opacity-90 transition-opacity duration-300">
          <div className="animate-marquee flex shrink-0 w-max gap-16 py-2 items-center">
            {[
              'Next.js / React', 'Python / FastAPI', 'PyTorch / TensorFlow', 
              'Hugging Face / LangChain', 'Pandas / NumPy', 'Matplotlib / Seaborn', 
              'D3.js / Streamlit', 'R Programming', 'PowerBI / Tableau', 
              'MongoDB / SQL', 'Tailwind CSS', 'Docker / AWS'
            ].concat([
              'Next.js / React', 'Python / FastAPI', 'PyTorch / TensorFlow', 
              'Hugging Face / LangChain', 'Pandas / NumPy', 'Matplotlib / Seaborn', 
              'D3.js / Streamlit', 'R Programming', 'PowerBI / Tableau', 
              'MongoDB / SQL', 'Tailwind CSS', 'Docker / AWS'
            ]).map((tech, idx) => (
              <span 
                key={idx} 
                className="text-slate-400 font-bold text-sm tracking-wide hover:text-white transition-colors whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Glass Card Showcase */}
          <div className="glass rounded-3xl p-10 relative overflow-hidden glass-glow-blue border-white/5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6 border border-blue-500/20">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-white font-heading text-2xl font-bold mb-4">Guiding Technical Excellence</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              HK Consultancy was created with a clear objective: to dissolve the technological boundary that stands between conceptual ideas and absolute execution. We assist client segments ranging from academic postgraduates to commercial startup enterprises.
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
              <div>
                <span className="block text-amber-500 font-heading text-2xl font-bold">100+</span>
                <span className="text-slate-500 text-xs font-semibold uppercase">Projects Managed</span>
              </div>
              <div>
                <span className="block text-blue-400 font-heading text-2xl font-bold">97%</span>
                <span className="text-slate-500 text-xs font-semibold uppercase">Client Approval</span>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">ABOUT HK CONSULTANCY</span>
          <h2 className="text-white font-heading text-3xl md:text-4xl font-bold leading-tight">
            Fusing Strategic Development With Structured Academic Rigor
          </h2>
          <p className="text-slate-400 leading-relaxed text-sm">
            Whether you require an automated scraping workflow, a custom full-stack React project, or guidelines for complex data visualizations, we deliver. We don't just hand over code bases; we make sure you fully understand the architectures through step-by-step documentation.
          </p>
          <ul className="flex flex-col gap-3">
            {[
              '100% Custom Written Software Codebases',
              'Rigorous Reference Methods & LaTeX Formatting Support',
              'Non-Disclosure Agreement (NDA) Privacy Guidelines',
              'Walkthrough Explanations and Training Sessions'
            ].map((text) => (
              <li key={text} className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Link href="/about" className="text-amber-500 hover:text-amber-400 font-semibold text-sm flex items-center gap-2 group w-fit">
              Read More About Our Mission
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-[#030610]/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">WHAT WE EXCEL AT</span>
            <h2 className="text-white font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">Core Consultancy Services</h2>
            <p className="text-slate-400 text-sm">High-end software engineering and academic advisory services designed to satisfy strict guidelines.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass p-8 rounded-2xl border-white/5 hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-heading text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">{service.desc}</p>
                  </div>
                  <Link 
                    href={service.href} 
                    className="text-amber-500 hover:text-amber-400 font-semibold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                  >
                    View Deliverables
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">WHY CLIENTS PREFER US</span>
          <h2 className="text-white font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">Core Operating Standards</h2>
          <p className="text-slate-400 text-sm">We maintain absolute transparency, strict security policies, and custom software delivery standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Users, title: 'Expert Team', desc: 'Hold postgraduate credentials and commercial full-stack experience.' },
            { icon: Clock, title: 'On-Time Delivery', desc: 'We deliver checkpoints and progressive drafts to guarantee launch schedules.' },
            { icon: ShieldCheck, title: 'Confidentiality', desc: 'Protected by Non-Disclosure Agreements. We never publish your repository code.' },
            { icon: Award, title: 'Affordable Rates', desc: 'Highly custom, modular pricing packages created for university budgets.' }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass p-8 rounded-2xl border-white/5 flex flex-col gap-4 text-center items-center">
                <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-amber-500 border border-white/5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-white font-heading text-lg font-bold">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-24 bg-[#030610]/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">TESTIMONIALS</span>
            <h2 className="text-white font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">What Our Clients Say</h2>
            <p className="text-slate-400 text-sm">Read true experiences from students, researchers, and startups who succeeded with our guidance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { quote: "HK Consultancy saved my graduation project. Their data processing scripts were extremely clean, and their walkthrough guide helped me answer all defense questions confidently.", author: "Akshat Gupta", role: "" },
              { quote: "We hired them to build a RAG-based chatbot for our SaaS portal. The implementation was robust, fast, and the code was exceptionally documented. Highly recommend.", author: "Sophia L.", role: "" },
              { quote: "Their Python pandas visualization dashboards were exactly what I needed for my thesis submission. Fast response times, affordable pricing, and absolute privacy.", author: "Kartik", role: "" }
            ].map((test, idx) => (
              <div key={idx} className="glass p-8 rounded-2xl border-white/5 flex flex-col justify-between">
                <p className="text-slate-400 text-sm leading-relaxed italic mb-6">"{test.quote}"</p>
                <div>
                  <h4 className="text-white font-semibold text-sm">{test.author}</h4>
                  <span className="text-amber-500 text-xs">{test.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">OUR COLLABORATION PROCESS</span>
          <h2 className="text-white font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">How We Work Together</h2>
          <p className="text-slate-400 text-sm">We keep the roadmap extremely clear so there are no surprises during delivery sprints.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col gap-4">
              <span className="text-amber-500/10 font-extrabold text-7xl font-heading leading-none select-none">{step.number}</span>
              <h3 className="text-white font-heading text-lg font-bold">{step.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-tr from-blue-950/20 to-amber-950/10 border-t border-white/5 relative">
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
          <h2 className="text-white font-heading text-3xl md:text-5xl font-bold leading-tight mb-6">
            Ready to Begin Your Technical or Academic Journey?
          </h2>
          <p className="text-slate-400 max-w-xl mb-10 leading-relaxed text-sm md:text-base">
            Reach out for a free briefing session. We will evaluate your files and outline a custom implementation pathway.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-500/15 flex items-center gap-2 hover:-translate-y-0.5 transition-all"
          >
            Start Your Free Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
