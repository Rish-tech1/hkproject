'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    service: initialService,
    budget: '',
    timeline: '',
    description: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const s = searchParams.get('service');
    if (s) {
      setFormData(prev => ({ ...prev, service: s }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.budget || !formData.timeline || !formData.description) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          organization: '',
          service: '',
          budget: '',
          timeline: '',
          description: ''
        });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network error. Please try again later.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      
      {/* Information Column */}
      <div className="lg:col-span-5 flex flex-col gap-8">
        <div>
          <span className="text-amber-500 font-bold text-xs uppercase tracking-widest block mb-3">INQUIRE</span>
          <h1 className="text-white font-heading text-3xl md:text-4xl font-bold leading-tight mb-4">
            Request A Free Briefing Consultation
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Fill in your project details, budget constraints, and expected deadlines. An expert consultant will review your inquiry and schedule a Zoom call within 24 hours.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-900 border border-white/5 text-amber-500 flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-heading text-sm font-bold mb-1">Direct Inquiries</h4>
              <p className="text-slate-400 text-xs hover:text-white transition-colors">
                <a href="mailto:admin@hkconsultancy.org">admin@hkconsultancy.org</a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-900 border border-white/5 text-amber-500 flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-heading text-sm font-bold mb-1">Direct Calling Support</h4>
              <p className="text-slate-400 text-xs">+91 9971585738</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-900 border border-white/5 text-amber-500 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-heading text-sm font-bold mb-1">Primary Office</h4>
              <p className="text-slate-400 text-xs">New Delhi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Column */}
      <div className="lg:col-span-7">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-8 md:p-12 rounded-3xl border-green-500/20 bg-green-950/5 text-center flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-white font-heading text-2xl font-bold">Consultation Requested!</h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-md">
              Thank you for submitting your project specifications. Our advisory committee is analyzing your requirements. We will contact you at your email address within 24 hours.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-4 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-semibold border border-white/5 transition-colors"
            >
              Submit Another Inquiry
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl border-white/5 flex flex-col gap-6 relative">
            
            {status === 'error' && (
              <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs text-slate-400 font-semibold uppercase">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Jane Doe"
                  className="px-4 py-3 bg-[#030610]/40 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                  required
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs text-slate-400 font-semibold uppercase">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. jane@example.com"
                  className="px-4 py-3 bg-[#030610]/40 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone Number */}
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-xs text-slate-400 font-semibold uppercase">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +1 (555) 019-2834"
                  className="px-4 py-3 bg-[#030610]/40 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                  required
                />
              </div>

              {/* Organization */}
              <div className="flex flex-col gap-2">
                <label htmlFor="organization" className="text-xs text-slate-400 font-semibold uppercase">Organization Name</label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="e.g. Stanford University / Acme Corp"
                  className="px-4 py-3 bg-[#030610]/40 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Service Required */}
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-xs text-slate-400 font-semibold uppercase">Required Service *</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="px-4 py-3 bg-[#030610] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                  required
                >
                  <option value="" disabled>Select service</option>
                  <option value="programming">Programming & Development</option>
                  <option value="data-analysis">Data Analysis & Viz</option>
                  <option value="research">Research & Academics</option>
                  <option value="ai-ml">AI & Machine Learning</option>
                  <option value="custom">Bespoke Custom Solutions</option>
                  <option value="documentation">Project Documentation</option>
                </select>
              </div>

              {/* Budget Range */}
              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className="text-xs text-slate-400 font-semibold uppercase">Budget Range *</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="px-4 py-3 bg-[#030610] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                  required
                >
                  <option value="" disabled>Select budget</option>
                  <option value="Under $500">Under $500</option>
                  <option value="$500 - $1,500">$500 - $1,500</option>
                  <option value="$1,500 - $5,000">$1,500 - $5,000</option>
                  <option value="$5,000+">$5,000+</option>
                </select>
              </div>

              {/* Timeline */}
              <div className="flex flex-col gap-2">
                <label htmlFor="timeline" className="text-xs text-slate-400 font-semibold uppercase">Timeline *</label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="px-4 py-3 bg-[#030610] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
                  required
                >
                  <option value="" disabled>Select duration</option>
                  <option value="Urgent (Under 1 week)">Urgent (Under 1 week)</option>
                  <option value="1 - 3 weeks">1 - 3 weeks</option>
                  <option value="1 - 2 months">1 - 2 months</option>
                  <option value="Flexible / Long term">Flexible / Long term</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label htmlFor="description" className="text-xs text-slate-400 font-semibold uppercase">Project Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Explain your project goals, data formats, required tech stacks, or academic guidelines..."
                rows={5}
                className="px-4 py-3 bg-[#030610]/40 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50 resize-y"
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-2 w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 disabled:from-blue-800/50 text-white rounded-full font-bold transition-all shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Requesting Consultation...
                </>
              ) : (
                'Request Consultation'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen py-16 relative">
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <Suspense fallback={<div className="text-center text-slate-400 text-sm">Loading form...</div>}>
          <ContactForm />
        </Suspense>
      </div>
    </div>
  );
}
