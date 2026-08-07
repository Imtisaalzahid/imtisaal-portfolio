import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, MapPin, Send, MessageSquare, CheckCircle, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-[1280px] mx-auto space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest text-accent-blue font-semibold">
              <MessageSquare size={14} />
              Get In Touch
            </div>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-primary tracking-tight">
              Let's Collaborate on Neural Systems.
            </h2>
            <p className="font-body text-on-surface-variant text-base leading-relaxed">
              Have a machine learning project, algorithmic challenge, or executive engineering inquiry? Send a message and let's turn computational concepts into high-throughput systems.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                <Mail size={20} />
              </div>
              <div>
                <div className="font-label text-xs text-on-surface-variant uppercase">Email Address</div>
                <a href={`mailto:${personalInfo.email}`} className="font-body text-sm font-semibold text-primary hover:text-accent-blue transition-colors">
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                <MapPin size={20} />
              </div>
              <div>
                <div className="font-label text-xs text-on-surface-variant uppercase">Primary Location</div>
                <div className="font-body text-sm font-semibold text-primary">
                  {personalInfo.location}
                </div>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="flex gap-4 pt-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-3.5 rounded-full bg-surface-glass border border-white/10 text-on-surface hover:text-white hover:bg-accent-blue transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3.5 rounded-full bg-surface-glass border border-white/10 text-on-surface hover:text-white hover:bg-accent-blue transition-colors"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Right Interactive Contact Form */}
        <div className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl relative">
          {submitted ? (
            <div className="py-16 text-center space-y-4 animate-fadeIn">
              <CheckCircle size={48} className="text-accent-blue mx-auto" />
              <h3 className="font-headline font-bold text-2xl text-primary">Message Sent Successfully!</h3>
              <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto">
                Thank you for reaching out. I'll review your inquiry and get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-label text-xs text-on-surface-variant uppercase font-medium">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-surface-container-low border border-white/10 rounded-xl px-4 py-3 text-sm text-primary placeholder-on-surface-variant/40 focus:outline-none focus:border-accent-blue transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-label text-xs text-on-surface-variant uppercase font-medium">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-surface-container-low border border-white/10 rounded-xl px-4 py-3 text-sm text-primary placeholder-on-surface-variant/40 focus:outline-none focus:border-accent-blue transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label text-xs text-on-surface-variant uppercase font-medium">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Machine Learning Project Inquiry"
                  className="w-full bg-surface-container-low border border-white/10 rounded-xl px-4 py-3 text-sm text-primary placeholder-on-surface-variant/40 focus:outline-none focus:border-accent-blue transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="font-label text-xs text-on-surface-variant uppercase font-medium">Project Details</label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your technical requirements, goals, and timeline..."
                  className="w-full bg-surface-container-low border border-white/10 rounded-xl px-4 py-3 text-sm text-primary placeholder-on-surface-variant/40 focus:outline-none focus:border-accent-blue transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-accent-blue hover:text-white py-4 px-8 rounded-xl font-label text-xs font-bold uppercase tracking-wider transition-all active:scale-[0.98] shadow-lg"
              >
                Transmit Message
                <Send size={16} />
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
