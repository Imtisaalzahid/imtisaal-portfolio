import React, { useState } from 'react';
import { marketProjects, personalInfo, certifications } from '../data/portfolioData';
import {
  ArrowLeft, ExternalLink, X,
  Layers, Globe, Award, ArrowUpRight, ShieldCheck
} from 'lucide-react';

// Real Favicon & Brand Logo loader for market projects
function RealProjectLogo({ domain, title }) {
  const [imgError, setImgError] = useState(false);
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

  if (imgError) {
    return (
      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-headline font-bold text-lg text-primary flex-shrink-0">
        {title.charAt(0)}
      </div>
    );
  }

  return (
    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 p-2 flex items-center justify-center flex-shrink-0">
      <img
        src={faviconUrl}
        alt={`${title} Logo`}
        className="w-full h-full object-contain"
        onError={() => setImgError(true)}
      />
    </div>
  );
}

export default function WorkPortfolio({ onBack }) {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div className="min-h-screen bg-[#020617] text-[#f8fafc] page-wrapper page-enter-right">

      {/* ── Top Bar ── */}
      <div className="sticky top-0 z-50 bg-[#020617]/95 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between max-w-full">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-slate-700 transition-all">
            <ArrowLeft size={15} />
          </div>
          <span className="font-headline text-sm font-semibold">Back to Home</span>
        </button>

        {/* Clean Header Title without Sparkles logo */}
        <div className="hidden sm:flex items-center gap-2">
          <Layers size={16} className="text-primary" />
          <div className="font-headline font-bold text-sm text-white">{personalInfo.name}</div>
          <span className="text-slate-600">|</span>
          <div className="font-label text-[10px] text-slate-400 tracking-widest uppercase">Commercial Market Portfolio</div>
        </div>

        {/* Contact CTA */}
        <a
          href="mailto:imtisaalzahid@gmail.com"
          className="inline-flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-label text-xs font-bold uppercase tracking-wider active:scale-95 transition-all"
        >
          Hire Me
        </a>
      </div>

      {/* ── Hero Banner (Clean, no neon blurs) ── */}
      <section className="relative py-14 px-4 sm:px-8 max-w-[1280px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 mb-5">
          <span className="font-label text-xs text-slate-300 uppercase tracking-widest">Live Market Projects & Production Web Apps</span>
        </div>

        <h1 className="font-headline font-extrabold text-4xl sm:text-6xl text-white mb-4 tracking-tight">
          Commercial Work Portfolio
        </h1>
        <p className="font-body text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
          Verified live client applications engineered by <span className="text-white font-semibold">{personalInfo.name}</span>. Real-world market deployments complete with real brand logos and direct live website links.
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4">
          {personalInfo.stats.map((s, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 px-6 py-3 rounded-xl flex flex-col items-center">
              <span className="font-headline font-extrabold text-2xl text-primary">{s.value}</span>
              <span className="font-label text-[10px] text-slate-400 uppercase tracking-wider">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Market Projects Grid ── */}
      <section className="pb-20 px-4 sm:px-8 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketProjects.map((project, idx) => (
            <div
              key={project.id}
              className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between group hover:border-slate-600 transition-all duration-200 shadow-md relative"
            >
              {/* Card Header with Real Logo & Category Badge */}
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <RealProjectLogo domain={project.domain} title={project.title} />
                  <span className={`font-label text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border ${project.badgeBg}`}>
                    {project.category}
                  </span>
                </div>

                {/* Title & Domain URL */}
                <div>
                  <h3 className="font-headline font-bold text-xl text-white leading-snug">
                    {project.title}
                  </h3>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-primary transition-colors mt-1"
                  >
                    <Globe size={12} className="text-slate-400" />
                    {project.domain}
                  </a>
                </div>

                {/* Description */}
                <p className="font-body text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="font-label text-[10px] uppercase tracking-wider font-semibold text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => setActiveModal(project)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 py-2.5 px-3 rounded-xl font-label text-xs font-bold uppercase tracking-wider transition-all active:scale-95"
                >
                  Overview
                  <ArrowUpRight size={13} />
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary hover:bg-blue-600 text-white py-2.5 px-3 rounded-xl font-label text-xs font-bold uppercase tracking-wider active:scale-95 transition-all"
                >
                  Visit Website
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Certifications Strip ── */}
      <section className="border-t border-slate-800 py-16 px-4 sm:px-8 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <Award size={20} className="text-primary" />
          <h2 className="font-headline font-bold text-2xl text-white">Professional Certifications</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, idx) => (
            <div key={idx} className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-start gap-4 hover:border-slate-700 transition-all">
              <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-primary flex-shrink-0">
                <Award size={18} />
              </div>
              <div>
                <span className="font-label text-[10px] uppercase font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                  {cert.badge}
                </span>
                <h4 className="font-headline font-bold text-sm text-white mt-1.5">{cert.title}</h4>
                <p className="font-body text-xs text-slate-400 mt-0.5">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-800 py-8 px-4 sm:px-8 text-center">
        <p className="font-body text-xs text-slate-500">
          © 2026 {personalInfo.name} · AI/ML Engineer · Full Stack Web Developer
        </p>
        <button
          onClick={onBack}
          className="mt-4 inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-label text-xs uppercase tracking-wider"
        >
          <ArrowLeft size={13} /> Return to Home
        </button>
      </footer>

      {/* ── Project Detail Modal ── */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={(e) => e.target === e.currentTarget && setActiveModal(null)}
        >
          <div className="bg-slate-900 max-w-2xl w-full rounded-2xl p-6 sm:p-8 space-y-6 relative border border-slate-700 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-4">
              <RealProjectLogo domain={activeModal.domain} title={activeModal.title} />
              <div>
                <span className={`font-label text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border ${activeModal.badgeBg}`}>
                  {activeModal.category}
                </span>
                <h3 className="font-headline font-bold text-2xl text-white mt-1">{activeModal.title}</h3>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span className="font-label text-xs text-slate-400 flex items-center gap-1.5">
                <Globe size={14} className="text-primary" /> Live Domain URL
              </span>
              <a
                href={activeModal.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                {activeModal.domain}
                <ExternalLink size={11} />
              </a>
            </div>

            <div className="space-y-3">
              <h4 className="font-headline font-bold text-sm text-white">
                Commercial Project Overview
              </h4>
              <p className="font-body text-sm text-slate-300 leading-relaxed">{activeModal.description}</p>
            </div>

            <div className="space-y-2">
              <h4 className="font-headline font-bold text-xs uppercase text-slate-400">Tech Stack & Infrastructure</h4>
              <div className="flex flex-wrap gap-2">
                {activeModal.tech.map((t, i) => (
                  <span key={i} className="font-label text-[10px] font-bold text-slate-300 bg-slate-800 border border-slate-700 px-3 py-1 rounded-md uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center gap-2 text-slate-300">
              <ShieldCheck size={16} className="text-green-400" />
              <span className="font-label text-xs font-semibold">Production Status: Active & Live on Market</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setActiveModal(null)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 py-3 rounded-xl font-label text-xs font-bold uppercase tracking-wider transition-all"
              >
                Close
              </button>
              <a
                href={activeModal.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white py-3 rounded-xl font-label text-xs font-bold uppercase tracking-wider transition-all"
              >
                Launch Live Site
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


