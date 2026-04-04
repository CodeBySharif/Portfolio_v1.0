'use client';

import React from 'react';
import { Mail, ArrowRight, Code, ExternalLink, Activity, Terminal } from 'lucide-react';

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.1-.34 6.36-1.53 6.36-7.07a5.5 5.5 0 0 0-1.54-3.9 5.2 5.2 0 0 0-.15-3.83s-1.26-.4-4.14 1.55a13.3 13.3 0 0 0-7.5 0C4.1 2.76 2.84 3.16 2.84 3.16a5.2 5.2 0 0 0-.15 3.83 5.5 5.5 0 0 0-1.54 3.9c0 5.54 3.26 6.73 6.36 7.07a4.8 4.8 0 0 0-1 3.02v4" />
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 selection:bg-purple-500/30 font-sans">

      {/* Background Decorative Blur */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 glass-panel border-b-0 border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tighter">
          <span className="text-white">Portfolio </span>
          <span className="text-gradient">Code By Sharif.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a href="#contact" className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all text-sm font-semibold border border-white/5">
          Let's Talk
        </a>
      </nav>

      <main className="relative z-10">

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center pt-20 px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-sm text-purple-300 font-medium mb-4 animate-pulse">
              <Activity size={16} />
              <span>Available for new opportunities</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Crafting digital <br />
              <span className="text-gradient">experiences</span> that matter.
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Hi, I'm Sharif Mohamad Syazwan. A passionate Software Engineer specializing in building exceptional websites, applications, and everything in between.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a href="#projects" className="px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all flex items-center gap-2">
                View My Work
                <ArrowRight size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full glass-panel text-white font-semibold hover:bg-white/10 transition-all flex items-center gap-2">
                <GithubIcon size={18} />
                GitHub Profile
              </a>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
              <p className="text-slate-400 max-w-xl mx-auto">The tools and technologies I use to bring ideas to life.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['TypeScript', 'React & Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'AWS', 'Python'].map((skill) => (
                <div key={skill} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center gap-4 group">
                  <div className="p-4 rounded-full bg-white/5 group-hover:bg-purple-500/20 transition-colors">
                    {skill.includes('React') ? <Code size={24} className="text-purple-400" /> : <Terminal size={24} className="text-blue-400" />}
                  </div>
                  <span className="font-semibold text-slate-200">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 md:flex justify-between items-end">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured <span className="text-gradient">Projects</span></h2>
                <p className="text-slate-400 max-w-xl">A selection of my recent work and personal experiments.</p>
              </div>
              <div className="mt-6 md:mt-0">
                <a href="https://github.com" className="text-purple-400 hover:text-purple-300 font-medium flex items-center gap-2">
                  View full archive <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'E-Commerce Platform',
                  desc: 'A full-stack e-commerce solution with real-time inventory management, Stripe integration, and a modern dashboard.',
                  tags: ['Next.js', 'Stripe', 'Tailwind', 'Prisma'],
                },
                {
                  title: 'AI Content Generator',
                  desc: 'A SaaS application leveraging OpenAI models to help creators generate engaging social media content.',
                  tags: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
                },
                {
                  title: 'Financial Dashboard',
                  desc: 'A beautiful data visualization tool mapping complex financial datasets into readable, interactive charts.',
                  tags: ['TypeScript', 'D3.js', 'Tailwind'],
                },
                {
                  title: 'Developer CLI',
                  desc: 'A command line interface tool written in Go to automate standard environment setup routines.',
                  tags: ['Go', 'CLI', 'Automation'],
                }
              ].map((project, idx) => (
                <div key={idx} className="glass-panel p-8 rounded-3xl group flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                    <p className="text-slate-400 mb-6 leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex items-center gap-4">
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                      <GithubIcon size={16} />
                      Code
                    </a>
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center relative z-10 glass-panel p-12 md:p-24 rounded-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's build something <span className="text-gradient">amazing</span>.</h2>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href="mailto:hello@example.com" className="inline-flex items-center gap-3 px-8 py-5 rounded-full bg-white text-black font-bold hover:bg-slate-200 transition-all text-lg">
              <Mail size={22} />
              Say Hello
            </a>

            <div className="flex justify-center gap-6 mt-16 text-slate-400">
              <a href="#" className="hover:text-purple-400 transition-colors p-3 glass-panel rounded-full"><GithubIcon size={24} /></a>
              <a href="#" className="hover:text-purple-400 transition-colors p-3 glass-panel rounded-full"><LinkedinIcon size={24} /></a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 bg-[#0B0F19]">
          <p>© {new Date().getFullYear()} Sharif Syazwan. Built with Next.js & Tailwind CSS.</p>
        </footer>

      </main>
    </div>
  );
}
