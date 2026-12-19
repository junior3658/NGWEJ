import React, { useEffect } from 'react';
import { Project } from '../../data/projects';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, AlertCircle, Target, FileText } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] bg-[#f7f5ef] border border-[#e2d8c5] shadow-2xl text-[#1c1917] p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-[#ede8dc] hover:bg-[#e2d8c5] text-[#1c1917] transition-all hover:scale-110 focus:outline-none border border-[#d8ccb8] z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono border bg-white/70 border-[#e2d8c5] text-[#57534e]">
              {project.status}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 font-serif text-[#1c1917]">
            {project.title}
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#57534e] mb-6">
            {project.subtitle}
          </p>

          {/* Project Screenshot Display */}
          {project.image && (
            <div className="relative w-full h-[280px] sm:h-[350px] rounded-2xl overflow-hidden shadow-xl border border-[#e2d8c5] mb-8">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          )}
        </div>

        {/* Metrics Bar */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white/70 border border-[#e2d8c5] backdrop-blur-md">
                <div className="text-xs font-mono mb-1 text-[#78716c]">{metric.label}</div>
                <div className="text-lg sm:text-xl font-bold text-[#8c6747] font-mono">{metric.value}</div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Problematique */}
          <div className="p-6 rounded-2xl bg-white/70 border border-[#e2d8c5]">
            <div className="flex items-center gap-2 text-rose-700 font-semibold mb-3">
              <AlertCircle className="w-5 h-5" />
              <span>Problématique</span>
            </div>
            <p className="text-sm leading-relaxed text-[#57534e]">
              {project.problem}
            </p>
          </div>

          {/* Objectif */}
          <div className="p-6 rounded-2xl bg-white/70 border border-[#e2d8c5]">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold mb-3">
              <Target className="w-5 h-5" />
              <span>Objectif & Solution</span>
            </div>
            <p className="text-sm leading-relaxed text-[#57534e]">
              {project.objective}
            </p>
          </div>
        </div>

        {/* Architecture & Tech Stack */}
        <div className="space-y-6 mb-8">
          <div className="p-6 rounded-2xl bg-white/70 border border-[#e2d8c5]">
            <div className="flex items-center gap-2 text-[#8c6747] font-semibold mb-3">
              <Layers className="w-5 h-5" />
              <span>Architecture Technique</span>
            </div>
            <p className="text-sm leading-relaxed mb-4 text-[#57534e]">
              {project.architecture}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-xl bg-[#c29b61]/15 border border-[#c29b61]/30 text-xs font-mono text-[#8c6747]">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="p-6 rounded-2xl bg-white/70 border border-[#e2d8c5]">
            <div className="flex items-center gap-2 text-purple-700 font-semibold mb-4">
              <Cpu className="w-5 h-5" />
              <span>Fonctionnalités Clés</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#57534e]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#e2d8c5]">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ede8dc] hover:bg-[#e2d8c5] border border-[#d8ccb8] text-[#1c1917] font-medium text-sm transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Code Source GitHub</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#1c1917] text-white font-semibold text-sm shadow-lg hover:scale-105 transition-all"
          >
            Fermer la vue
          </button>
        </div>
      </div>
    </div>
  );
};
