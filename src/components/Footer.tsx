'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Loader2, Mail, Phone, MapPin } from 'lucide-react';

// Inline SVG components for Instagram and LinkedIn because they are missing in the local lucide-react package version.
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    // Simulate subscribe
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <footer className="bg-[#030610] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center overflow-hidden shadow-lg">
              <img src="/logo.png" alt="HK Consultancy" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              HK <span className="text-amber-500">Consultancy</span>
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Transforming complex technical requirements and academic queries into scalable codebases, dashboards, and research achievements.
          </p>
          <div className="flex flex-col gap-3 mt-2 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-500" />
              <span>+91 9971585738</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-500" />
              <span>admin@hkconsultancy.org</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span>New Delhi</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 mt-2">
            <a 
              href="https://www.instagram.com/hkconsultancy_org/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:border-amber-500/20 hover:bg-slate-900/90 transition-all duration-300"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a 
              href="https://www.linkedin.com/company/consultancy-hk/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:border-amber-500/20 hover:bg-slate-900/90 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Sitemap</h4>
          <ul className="flex flex-col gap-4">
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors text-sm">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-slate-400 hover:text-white transition-colors text-sm">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-slate-400 hover:text-white transition-colors text-sm">
                Services
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="text-slate-400 hover:text-white transition-colors text-sm">
                Portfolio Showcase
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources / Admin */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Resources</h4>
          <ul className="flex flex-col gap-4">
            <li>
              <Link href="/contact" className="text-slate-400 hover:text-white transition-colors text-sm">
                Book Consultation
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                Privacy Guidelines
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="text-amber-500/80 hover:text-amber-400 transition-colors text-sm font-medium">
                Admin Panel Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Stay Connected (Newsletter) */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Stay Informed</h4>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Subscribe to our monthly newsletter for engineering tips, tech stacks, and academic templates.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              disabled={status === 'loading' || status === 'success'}
              className="px-4 py-2.5 bg-slate-900 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50 w-full disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="w-10 h-10 flex-shrink-0 bg-blue-600 hover:bg-blue-500 text-white rounded-xl flex items-center justify-center transition-colors disabled:bg-blue-700/50"
            >
              {status === 'loading' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : status === 'success' ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          </form>
          {status === 'error' && (
            <p className="text-red-400 text-xs mt-2">Please provide a valid email address.</p>
          )}
          {status === 'success' && (
            <p className="text-green-400 text-xs mt-2">Subscribed successfully!</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
        <p>© {new Date().getFullYear()} HK Consultancy Group. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
