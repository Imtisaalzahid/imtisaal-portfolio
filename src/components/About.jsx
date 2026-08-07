import React from 'react';
import { personalInfo, certifications } from '../data/portfolioData';
import { User, GraduationCap, Award, Globe, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    "BS Computer Science Degree",
    "Artificial Intelligence Specialization",
    "Machine Learning & Deep Learning",
    "Computer Vision & Object Tracking",
    "Full Stack Development (React/Next.js)",
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 max-w-[1280px] mx-auto space-y-12">
      
      {/* Section Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest text-primary font-semibold">
          <User size={14} />
          About Me
        </div>
        <h2 className="font-headline text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Background & Engineering Focus
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Bio & Highlights */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-5">
            <h3 className="font-headline font-bold text-2xl text-white flex items-center gap-2.5">
              <GraduationCap className="text-primary" size={24} />
              Computer Science & AI Background
            </h3>
            <p className="font-body text-slate-300 text-sm sm:text-base leading-relaxed">
              {personalInfo.bio}
            </p>

            <div className="pt-4 border-t border-slate-800 space-y-3">
              <h4 className="font-headline font-semibold text-sm text-slate-200 uppercase tracking-wider">
                Core Specialization Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 font-body text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Languages Spoken Card (Clean, no flag emojis) */}
          <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-slate-800 text-primary border border-slate-700">
                <Globe size={20} />
              </div>
              <div>
                <div className="font-headline font-bold text-sm text-white">Spoken Languages</div>
                <div className="font-body text-xs text-slate-400">Multilingual Communication</div>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="px-3 py-1 bg-slate-800 rounded-full font-body text-xs text-white border border-slate-700">English</span>
              <span className="px-3 py-1 bg-slate-800 rounded-full font-body text-xs text-white border border-slate-700">Urdu</span>
            </div>
          </div>
        </div>

        {/* Right Column: Certifications */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
            <h3 className="font-headline font-bold text-xl text-white flex items-center gap-2.5">
              <Award className="text-primary" size={24} />
              Professional Certifications
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="font-label text-[10px] uppercase font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/30">
                      {cert.badge}
                    </span>
                  </div>
                  <h4 className="font-headline font-bold text-base text-white">{cert.title}</h4>
                  <p className="font-body text-xs text-slate-400">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

