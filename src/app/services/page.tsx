'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Code, BarChart2, BookOpen, Brain, Target, FileText, 
  Check, ArrowRight, Sparkles
} from 'lucide-react';

export default function ServicesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const detailedServices = [
    {
      id: 'programming',
      title: 'Programming & Development',
      icon: Code,
      badge: 'Software Engineering',
      desc: 'We compile modern, performant, and scalable applications. From client-side frameworks to robust server logic and migrations, we craft code to your technical specification.',
      deliverables: [
        'Web Applications: Responsive interfaces built using React, Next.js, and HTML5.',
        'Mobile Applications: Native-like cross-platform applications built via modern SDKs.',
        'Full Stack Development: End-to-end setups incorporating secure relational/NoSQL databases.',
        'API Development: Clean RESTful and GraphQL endpoints documented using OpenAPI/Swagger.',
        'SaaS Products: Multitenant microservice setups configured for custom monetization workflows.'
      ]
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis & Visualization',
      icon: BarChart2,
      badge: 'Data Intelligence',
      desc: 'Extracting key value from complex datasets. We run mathematical models, compile statistical validation reports, and build custom web dashboards.',
      deliverables: [
        'Interactive Dashboards: Real-time custom indicators using Streamlit, Plotly, or PowerBI.',
        'Business Analytics: Trend models, forecasting indices, and market behavior studies.',
        'Data Processing: High-performance python script libraries (Pandas, PySpark, NumPy).',
        'Reporting Systems: Structured summaries, database integrations, and export pipelines.'
      ]
    },
    {
      id: 'research',
      title: 'Research & Academic Projects',
      icon: BookOpen,
      badge: 'Academic Support',
      desc: 'Guiding scholars and graduate students through strict methodology layouts. We help you structuralize research findings and organize data outputs.',
      deliverables: [
        'Research Assistance: Thorough literature reviews and systematic indexing structures.',
        'Final Year Projects: Step-by-step guidance through architecture selection and validation.',
        'Technical Reports: Academic formatting (LaTeX templates, APA/IEEE citations).',
        'Documentation Guides: Clear explanations of complex theories and calculation matrices.'
      ]
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning Solutions',
      icon: Brain,
      badge: 'Cognitive Computing',
      desc: 'Deploying neural networks and intelligent API structures inside your application. We train custom classifiers, set up RAG vector systems, and write chatbots.',
      deliverables: [
        'AI Chatbots: Conversational agents linked with custom dataset knowledge bases (LLMs).',
        'Computer Vision: Image classification, segmentation, and object trackers (YOLO).',
        'NLP Applications: Sentiment indexers, entity recognizers, and translation pipelines.',
        'Predictive Analytics: Custom machine learning classifiers built with Scikit-learn or TensorFlow.'
      ]
    },
    {
      id: 'custom',
      title: 'Client-Based Customized Solutions',
      icon: Target,
      badge: 'Bespoke Automation',
      desc: 'Providing specialized scripts and automation workflows designed for unique client requirements.',
      deliverables: [
        'Business Automation: Automated report emailers, spreadsheet synchronizers, and Slack alerts.',
        'Enterprise Solutions: Integrated database interfaces, role managers, and audit logs.',
        'Custom Software: Proprietary calculations, hardware integrations, and microservices.'
      ]
    },
    {
      id: 'documentation',
      title: 'Project Guidance & Documentation Support',
      icon: FileText,
      badge: 'Architecture & Reports',
      desc: 'Ensuring your codebases are fully supported by high-quality specification drafts.',
      deliverables: [
        'SRS Documentation: Clear Software Requirement Specifications detailing all functional parameters.',
        'Technical Reports: Development walkthroughs, API dictionaries, and database schemas.',
        'Architecture Design: Clear UML sequence, class, database ERD, and wireframe diagrams.',
        'Project Consultation: Mock presentations, walkthrough tutorials, and code explanation videos.'
      ]
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden py-16">
      {/* Background Radial Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Our Technical Competencies
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Detailed Service <span className="text-gradient-gold">Capabilities</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Every deliverable we craft is built strictly custom to satisfy your guidelines. We accompany code handovers with detailed video walkthroughs and documentation.
          </p>
        </div>

        {/* Detailed Grid */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col gap-16"
        >
          {detailedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.section
                id={service.id}
                key={service.id}
                variants={itemVariants}
                className="glass rounded-3xl p-8 md:p-12 border-white/5 relative overflow-hidden group hover:border-blue-500/10 transition-colors duration-300"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors duration-300" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
                  {/* Summary Column */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">{service.badge}</span>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                        <Icon className="w-7 h-7" />
                      </div>
                      <h2 className="text-white font-heading text-2xl font-bold">{service.title}</h2>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
                    <div className="mt-4">
                      <Link
                        href={`/contact?service=${service.id}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25"
                      >
                        Inquire About This Service
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Deliverables Column */}
                  <div className="lg:col-span-7 bg-[#030610]/40 rounded-2xl p-6 md:p-8 border border-white/5">
                    <h3 className="text-white font-heading text-lg font-bold mb-6 flex items-center gap-2">
                      <Check className="w-5 h-5 text-amber-500" />
                      Core Deliverables
                    </h3>
                    <ul className="flex flex-col gap-6">
                      {service.deliverables.map((item, idx) => {
                        const [title, body] = item.split(': ');
                        return (
                          <li key={idx} className="flex gap-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                            <div className="text-sm">
                              <span className="text-white font-semibold block mb-1">{title}</span>
                              <span className="text-slate-400 leading-relaxed">{body}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </motion.section>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
