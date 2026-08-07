import React, { useState, useEffect } from 'react';
import { Home, User, Code2, Briefcase, Layers, Mail, ArrowRight, Briefcase as BriefcaseIcon } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onPortfolioSwitch }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [mobileNavVisible, setMobileNavVisible] = useState(true);
  const lastScrollY = React.useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      // Hide mobile nav when scrolling down, show when scrolling up
      if (currentY > lastScrollY.current + 8 && currentY > 80) {
        setMobileNavVisible(false);
      } else if (currentY < lastScrollY.current - 8) {
        setMobileNavVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const navLinks = [
    { name: 'Home',       href: '#home',       id: 'home',       icon: Home },
    { name: 'Services',   href: '#skills',     id: 'skills',     icon: Code2 },
    { name: 'Portfolio',  href: '#projects',   id: 'projects',   icon: Layers },
    { name: 'About',      href: '#about',      id: 'about',      icon: User },
    { name: 'Contact',    href: '#contact',    id: 'contact',    icon: Mail },
  ];

  return (
    <>
      {/* Desktop Sticky Navigation */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-[1280px] z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#111827]/98 backdrop-blur-lg border border-slate-700/80 py-2.5 px-5 rounded-full shadow-xl'
            : 'bg-[#0f172a]/90 backdrop-blur-md border border-slate-800/70 py-3 px-6 rounded-full'
        }`}
      >
        <div className="flex items-center justify-between gap-4">

          {/* Brand Name */}
          <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
              <span className="font-headline font-black text-xs text-primary">IZ</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-headline font-bold text-base text-white tracking-tight group-hover:text-primary transition-colors">
                {personalInfo.name}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links – pill buttons with icon + text */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-800/60 rounded-full px-1.5 py-1.5 border border-slate-700/50">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveTab(link.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-body text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-slate-700 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
                  }`}
                >
                  <Icon size={13} />
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right CTA – GET A QUOTE style */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              onClick={onPortfolioSwitch}
              id="work-portfolio-btn"
              className="hidden sm:inline-flex items-center gap-2 bg-white text-black hover:bg-slate-100 px-5 py-2.5 rounded-full font-headline text-xs font-bold uppercase tracking-wider active:scale-95 transition-all shadow-sm"
            >
              Work Portfolio
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar – icon-only rounded pill, hides on scroll down */}
      <div
        className={`lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-auto transition-transform duration-300 ease-in-out ${
          mobileNavVisible ? 'translate-y-0' : 'translate-y-[120%]'
        }`}
      >
        <div className="flex items-center gap-1 bg-[#111827]/95 backdrop-blur-xl border border-slate-700/60 px-3 py-2.5 rounded-full shadow-xl">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveTab(link.id)}
                aria-label={link.name}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${
                  isActive
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon size={18} />
              </a>
            );
          })}
          {/* Mobile Work Portfolio icon button */}
          <button
            onClick={onPortfolioSwitch}
            aria-label="Work Portfolio"
            className="w-10 h-10 flex items-center justify-center rounded-full text-primary bg-primary/15 hover:bg-primary/25 transition-all"
          >
            <BriefcaseIcon size={18} />
          </button>
        </div>
      </div>
    </>
  );
}
