import React, { useState, useEffect } from 'react';
import { ArrowDownRight, Mail, Download, CheckCircle, ChevronRight, Github, Linkedin, Instagram, Smartphone, Monitor } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Animated role typer
function RoleTyper({ roles }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx, roles]);

  return (
    <span className="text-blue-400 font-extrabold">
      {displayed}
      <span className="cursor-blink text-blue-400 ml-0.5">|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-24 px-4 sm:px-6 max-w-[1280px] mx-auto">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* ── Left: Text Column ── */}
        <div className="lg:col-span-7 space-y-7 animate-fadeInUp">

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            <span className="font-label text-xs tracking-wider text-slate-300 uppercase font-medium">
              {personalInfo.status}
            </span>
          </div>

          {/* Main Headline */}
          <div className="space-y-3">
            <p className="font-label text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold">
              Hello, I'm
            </p>
            <h1 className="font-headline font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-white">
              {personalInfo.name}
            </h1>

            {/* Role Typer */}
            <div className="text-xl sm:text-2xl lg:text-3xl font-headline min-h-[2.5rem] flex items-center">
              <RoleTyper roles={personalInfo.titleRoles} />
            </div>

            {/* Role pill badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {["Agentic AI", "Reinforcement Learning (RL)", "Deep Neural Networks (DNN)", "Computer Vision"].map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 font-label text-[11px] text-slate-300 uppercase tracking-wider"
                >
                  <ChevronRight size={10} className="text-primary" />
                  {role}
                </span>
              ))}
            </div>

            <p className="font-body text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed pt-1">
              {personalInfo.subtitle}
            </p>
          </div>

          {/* ── Service Type Buttons (Mobile & Web) ── */}
          <div className="flex flex-wrap gap-3 pt-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
              <Smartphone size={15} className="text-blue-400" />
              <span className="font-label text-xs font-semibold uppercase tracking-wider">Mobile Dev</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
              <Monitor size={15} className="text-blue-400" />
              <span className="font-label text-xs font-semibold uppercase tracking-wider">Web Dev</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
              <ChevronRight size={15} className="text-blue-400" />
              <span className="font-label text-xs font-semibold uppercase tracking-wider">AI/ML Systems</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-7 py-3.5 rounded-full font-headline text-sm font-semibold tracking-wide active:scale-95 transition-all"
            >
              View Projects
              <ArrowDownRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 px-7 py-3.5 rounded-full font-headline text-sm font-semibold tracking-wide active:scale-95 transition-all"
            >
              <Mail size={16} />
              Hire Me
            </a>

            {/* Download CV Button */}
            <a
              href={personalInfo.resumeUrl}
              download="Imtisaal_Zahid_CV.pdf"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 px-7 py-3.5 rounded-full font-headline text-sm font-semibold tracking-wide active:scale-95 transition-all"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-1">
            <span className="font-label text-[10px] text-slate-500 uppercase tracking-widest">Follow</span>
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all"
              >
                <Github size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all"
              >
                <Instagram size={16} />
              </a>
            </div>
            <span className="font-mono text-[10px] text-slate-500">@imtisaalzahid134</span>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
            {personalInfo.stats.map((stat, idx) => (
              <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
                <div className="font-headline font-extrabold text-2xl text-primary">
                  {stat.value}
                </div>
                <div className="font-body text-xs text-slate-400 font-medium mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Profile Picture ── */}
        <div className="lg:col-span-5 flex justify-center animate-fadeIn">
          <div className="relative">

            {/* Image Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-slate-800 bg-slate-900 shadow-xl">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop";
                }}
              />
            </div>

            {/* Floating Specialization Pill */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-slate-900 border border-slate-800 shadow-lg flex items-center gap-2 whitespace-nowrap">
              <CheckCircle size={15} className="text-green-400" />
              <span className="font-headline text-xs font-bold text-white">Python · AI · Full Stack</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
