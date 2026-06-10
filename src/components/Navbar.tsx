'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ];

  // If path starts with /admin, we show an admin-specific navbar, or simple links
  const isAdmin = pathname.startsWith('/admin');

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#050a18]/85 border-b border-white/5 backdrop-blur-md shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
            <img src="/logo.png" alt="HK Consultancy" className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white font-sans">
            HK <span className="text-amber-500">Consultancy</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        {!isAdmin ? (
          <>
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`font-medium text-[0.95rem] transition-colors relative py-1 hover:text-white ${
                      isActive ? 'text-amber-500' : 'text-slate-400'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 rounded" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/contact"
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-full font-medium text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/25 flex items-center gap-2"
              >
                Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        ) : (
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-400 hover:text-white text-sm font-medium">
              View Website
            </Link>
            {pathname.includes('/dashboard') && (
              <button
                onClick={async () => {
                  await fetch('/api/admin/login', { method: 'DELETE' });
                  window.location.href = '/admin/login';
                }}
                className="text-red-400 hover:text-red-300 text-sm font-medium"
              >
                Log Out
              </button>
            )}
          </nav>
        )}

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[60px] z-40 bg-[#050a18] border-t border-white/5 transition-transform duration-300 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col p-8 gap-6">
          {!isAdmin ? (
            <>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors ${
                      isActive ? 'text-amber-500' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-center text-white rounded-xl font-medium transition-colors hover:from-blue-500"
              >
                Free Consultation
              </Link>
            </>
          ) : (
            <>
              <Link href="/" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                View Website
              </Link>
              {pathname.includes('/dashboard') && (
                <button
                  onClick={async () => {
                    await fetch('/api/admin/login', { method: 'DELETE' });
                    window.location.href = '/admin/login';
                  }}
                  className="w-full py-3 bg-red-950/20 border border-red-500/20 text-red-400 rounded-xl font-medium"
                >
                  Log Out
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
