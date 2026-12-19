import React from 'react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { CoverflowCarousel } from '../components/projects/CoverflowCarousel';
import { Project } from '../data/projects';
import { 
  ArrowRight, Sparkles, MapPin, GraduationCap, Briefcase, 
  Brain, Code, ShieldCheck, Terminal, ExternalLink, ChevronRight, Play 
} from 'lucide-react';

interface HomeProps {
  setActiveTab: (tab: 'home' | 'skills' | 'projects' | 'contact') => void;
  onSelectProject: (project: Project) => void;
}

export const Home: React.FC<HomeProps> = ({ setActiveTab, onSelectProject }) => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Cinematic Hero Section (Pinterest architectural style) */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        
        {/* Main Hero Card Container */}
        <div className="relative rounded-[2.5rem] bg-[#f0ebd9] border border-[#e2d8c5] p-6 sm:p-12 shadow-2xl overflow-hidden">
          {/* Background architectural glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c29b61]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top architecture tags */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-[#e2d8c5]">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold tracking-widest text-[#8c6747] uppercase">
                INTELLIGENCE ARTIFICIELLE • LOGICIEL • ARCHITECTURE
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-6 text-xs font-mono text-[#78716c]">
              <span>MODERN</span>
              <span>•</span>
              <span>SCALABLE</span>
              <span>•</span>
              <span>TIMELESS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Right Visual Column with Real Photograph (Appears FIRST on mobile) */}
            <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-lg">
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/80 group h-[420px] sm:h-[480px]">
                  <img 
                    src="/assets/aistudio/junior_photo.jpeg" 
                    alt="Ngwej Mulap Junior"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono text-amber-300 font-semibold tracking-wider">NGWEJ MULAP JUNIOR</div>
                      <div className="text-lg font-bold font-serif">Étudiant BAC 3 IA • Lubumbashi, RDC</div>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Title & Pitch (Appears SECOND on mobile) */}
            <div className="lg:col-span-6 space-y-6 text-left order-2 lg:order-1">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#1c1917] leading-[1.1] font-serif">
                Intelligence <br />
                <span className="italic font-normal text-[#8c6747]">That Inspires.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#57534e] leading-relaxed">
                {profileData.tagline}
              </p>

              <p className="text-sm text-[#78716c] leading-relaxed">
                {profileData.bio}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => { setActiveTab('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="flex items-center gap-2 px-7 py-4 rounded-full bg-[#1c1917] hover:bg-[#292524] text-white font-semibold text-sm shadow-xl shadow-black/15 hover:scale-105 transition-all group"
                >
                  <span>Explorer mes Projets</span>
                  <ArrowRight className="w-4 h-4 text-[#c29b61] group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="flex items-center gap-2 px-7 py-4 rounded-full bg-white/80 hover:bg-white border border-[#d8ccb8] text-[#1c1917] font-semibold text-sm shadow-sm transition-all hover:scale-105"
                >
                  <Play className="w-3.5 h-3.5 fill-[#c29b61] text-[#c29b61]" />
                  <span>Me Contacter</span>
                </button>
              </div>
            </div>

          </div>

          {/* Bottom Metric Cards inside Hero */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-[#e2d8c5]">
            {profileData.stats.map((stat, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white/60 border border-[#e2d8c5] backdrop-blur-md shadow-sm">
                <div className="text-xs text-[#78716c] font-mono mb-1">{stat.label}</div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#1c1917] font-mono">{stat.value}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Experience Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#e2d8c5]">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
            Parcours Professionnel
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1c1917] tracking-tight font-serif">
            Expériences & Stages en Ingénierie
          </h2>
          <p className="text-sm sm:text-base text-[#57534e]">
            Un engagement concret au service de structures technologiques et universitaires de premier plan à Lubumbashi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profileData.experiences.map((exp) => (
            <div key={exp.id} className="p-8 rounded-[2rem] bg-[#f0ebd9] border border-[#e2d8c5] shadow-xl space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-[#c29b61]/20 text-[#8c6747] font-semibold">
                    {exp.period}
                  </span>
                  <span className="text-xs font-mono text-[#78716c]">{exp.location}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1c1917] mb-1 font-serif">{exp.role}</h3>
                  <div className="text-[#8c6747] font-semibold text-sm">{exp.organization}</div>
                </div>
                <p className="text-sm text-[#57534e] leading-relaxed">
                  {exp.description}
                </p>
                <ul className="space-y-2">
                  {exp.achievements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#57534e]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c29b61] mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#e2d8c5] flex flex-wrap gap-2">
                {exp.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-lg bg-white/70 border border-[#d8ccb8] text-xs font-mono text-[#57534e]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Immersive Coverflow Carousel Preview Section */}
      <section className="py-20 border-t border-[#e2d8c5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-4 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
            Galerie Immersive
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1c1917] tracking-tight font-serif">
            Projets Phares & Innovations IA
          </h2>
          <p className="text-sm sm:text-base text-[#57534e] max-w-2xl mx-auto">
            Explorez les solutions logicielles et les systèmes intelligents que j'ai conçus et développés.
          </p>
        </div>

        <CoverflowCarousel projects={projectsData} onSelectProject={onSelectProject} />

        <div className="text-center mt-8">
          <button
            onClick={() => { setActiveTab('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#1c1917] hover:bg-[#292524] text-white font-semibold text-sm shadow-xl transition-all hover:scale-105"
          >
            <span>Voir tous les projets en détail</span>
            <ChevronRight className="w-4 h-4 text-[#c29b61]" />
          </button>
        </div>
      </section>
    </div>
  );
};
