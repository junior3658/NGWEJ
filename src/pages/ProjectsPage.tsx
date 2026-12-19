import React, { useState } from 'react';
import { projectsData, Project } from '../data/projects';
import { CoverflowCarousel } from '../components/projects/CoverflowCarousel';
import { LayoutGrid, Layers, Search, ArrowUpRight, Github, Sparkles } from 'lucide-react';

interface ProjectsPageProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onSelectProject }) => {
  const [viewMode, setViewMode] = useState<'coverflow' | 'grid'>('coverflow');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Tous', 'FinTech & Web3', 'Intelligence Artificielle & Data', 'EdTech & IA', 'Productivité & Automatisation', 'CivicTech & Santé', 'E-commerce & Retail', 'Edge AI & Robotique', 'Logiciel Institutionnel'];

  const filteredProjects = projectsData.filter((p) => {
    const matchesCat = selectedCategory === 'Tous' || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
          Portfolio de Réalisations
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1c1917] tracking-tight font-serif">
          Projets & Innovations Logicielles
        </h1>
        <p className="text-sm sm:text-base text-[#57534e] leading-relaxed">
          Découvrez mes applications, systèmes d'IA et plateformes full-stack conçus avec rigueur et ambition.
        </p>
      </div>

      {/* View Mode Toggle & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#ede8dc] border border-[#e2d8c5]">
          <button
            onClick={() => setViewMode('coverflow')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'coverflow'
                ? 'bg-[#1c1917] text-white shadow-md'
                : 'text-[#57534e] hover:text-[#1c1917]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Carrousel 3D</span>
          </button>

          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'grid'
                ? 'bg-[#1c1917] text-white shadow-md'
                : 'text-[#57534e] hover:text-[#1c1917]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Grille</span>
          </button>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78716c]" />
          <input
            type="text"
            placeholder="Rechercher par titre ou techno..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/70 border border-[#e2d8c5] text-[#1c1917] text-xs placeholder:text-[#78716c] focus:outline-none focus:border-[#c29b61]"
          />
        </div>
      </div>

      {/* Categories if Grid mode */}
      {viewMode === 'grid' && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1c1917] text-white shadow-md'
                  : 'bg-[#ede8dc] border border-[#e2d8c5] text-[#57534e] hover:text-[#1c1917]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Content based on viewMode */}
      {viewMode === 'coverflow' ? (
        <div className="py-8">
          <CoverflowCarousel projects={filteredProjects} onSelectProject={onSelectProject} />
          <div className="text-center text-xs text-[#78716c] mt-4 font-mono">
            Utilisez les flèches du clavier ou glissez pour naviguer dans le carrousel 3D. Cliquez pour voir les détails.
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="p-6 rounded-[2rem] bg-[#f0ebd9] border border-[#e2d8c5] hover:border-[#c29b61]/60 shadow-xl cursor-pointer transition-all duration-300 flex flex-col justify-between group hover:scale-[1.02]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-[#78716c]">
                    {project.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#1c1917] mb-2 group-hover:text-[#8c6747] transition-colors font-serif">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#57534e] line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>

                <div className={`relative h-28 rounded-2xl bg-gradient-to-br ${project.accentColor} p-4 flex flex-col justify-between overflow-hidden shadow-inner text-white`}>
                  <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/90 bg-black/30 px-2 py-0.5 rounded">
                      {project.status}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                  <div className="relative z-10 flex items-center gap-1.5 flex-wrap">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-gray-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#e2d8c5] flex items-center justify-between text-xs">
                <span className="text-[#8c6747] font-semibold">Découvrir le projet</span>
                <Sparkles className="w-3.5 h-3.5 text-[#c29b61]" />
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-[#78716c]">
          Aucun projet ne correspond à votre recherche.
        </div>
      )}
    </div>
  );
};
