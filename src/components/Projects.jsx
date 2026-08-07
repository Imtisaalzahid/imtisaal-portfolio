import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { Layers, X, Code2, ArrowUpRight, Cpu } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('ALL');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['ALL', 'AI/ML', 'DEEP LEARNING', 'COMPUTER VISION', 'AGENTIC AI'];

  const filteredProjects = filter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category.toUpperCase() === filter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 max-w-[1280px] mx-auto space-y-10">
      
      {/* Header section */}
      <div className="space-y-4 text-left">
        <div className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest text-primary font-semibold">
          <Layers size={14} />
          Technical Showcases
        </div>
        <h2 className="font-headline text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Curated Technical Showcases
        </h2>
        <p className="font-body text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          Curated technical showcases focusing on high-fidelity AI engineering, Deep Learning, and Agentic AI architectures.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-label text-xs font-semibold tracking-wider transition-all border ${
              filter === cat
                ? 'bg-white text-black border-white shadow-md scale-105'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between group hover:border-slate-700 transition-all duration-200"
          >
            {/* Card Image Banner */}
            <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-950">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
              
              <div className="absolute top-4 right-4">
                <span className="font-label text-[10px] uppercase font-bold tracking-wider text-slate-200 bg-slate-900/90 px-3 py-1 rounded-full border border-slate-700">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between -mt-6 relative z-10">
              
              <div className="space-y-3">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="font-label text-[10px] uppercase tracking-wider font-semibold text-slate-300 bg-slate-800 border border-slate-700 px-3 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-headline font-bold text-2xl text-white">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* View Details Action Button */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="font-label text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Cpu size={14} className="text-primary" />
                  {project.stats}
                </span>

                <button
                  onClick={() => setActiveModalProject(project)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 py-2.5 px-6 rounded-xl font-label text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95"
                >
                  VIEW DETAILS
                  <ArrowUpRight size={14} />
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup for Project Details */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 max-w-2xl w-full rounded-2xl p-6 sm:p-8 space-y-6 relative border border-slate-700 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {activeModalProject.tech.map((t, idx) => (
                  <span key={idx} className="font-label text-[10px] font-bold text-slate-300 bg-slate-800 border border-slate-700 px-3 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="font-headline font-bold text-3xl text-white">
                {activeModalProject.title}
              </h3>
            </div>

            <div className="rounded-xl overflow-hidden h-64 bg-slate-950">
              <img src={activeModalProject.image} alt={activeModalProject.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-4">
              <h4 className="font-headline font-bold text-base text-white">
                Architectural Breakdown
              </h4>
              <p className="font-body text-sm text-slate-300 leading-relaxed">
                {activeModalProject.description}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span className="font-label text-xs text-slate-400">Performance Metrics</span>
              <span className="font-label text-xs font-bold text-primary">{activeModalProject.stats}</span>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveModalProject(null)}
                className="bg-primary text-white hover:bg-blue-600 px-6 py-2.5 rounded-xl font-label text-xs uppercase font-bold tracking-wider active:scale-95 transition-all"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

