import React, { useState } from 'react';
import { skillsData, Skill } from '../data/skills';
import { 
  Code, Cpu, Database, Brain, Terminal, Layers, Server, 
  Globe, Zap, Palette, HardDrive, Binary, BarChart3, GitBranch, Box, Workflow, Network, Search, Sparkles
} from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Tous', 'Développement', 'Bases de données', 'Intelligence Artificielle', 'Outils & Ingénierie'];

  const getSkillBadge = (name: string) => {
    switch (name) {
      case "Python": return { bg: "bg-blue-500/20 text-blue-700 border-blue-500/30", symbol: "Py" };
      case "JavaScript / TypeScript": return { bg: "bg-amber-500/20 text-amber-800 border-amber-500/30", symbol: "JS" };
      case "React": return { bg: "bg-cyan-500/20 text-cyan-800 border-cyan-500/30", symbol: "Re" };
      case "Django & Flask": return { bg: "bg-emerald-500/20 text-emerald-800 border-emerald-500/30", symbol: "Dj" };
      case "PHP & Laravel": return { bg: "bg-purple-500/20 text-purple-800 border-purple-500/30", symbol: "Ph" };
      case "FastAPI": return { bg: "bg-teal-500/20 text-teal-800 border-teal-500/30", symbol: "FA" };
      case "HTML / CSS & Tailwind": return { bg: "bg-orange-500/20 text-orange-800 border-orange-500/30", symbol: "Tw" };
      case "PostgreSQL": return { bg: "bg-indigo-500/20 text-indigo-800 border-indigo-500/30", symbol: "PG" };
      case "MySQL": return { bg: "bg-sky-500/20 text-sky-800 border-sky-500/30", symbol: "MY" };
      case "SQLite": return { bg: "bg-blue-600/20 text-blue-900 border-blue-600/30", symbol: "SQL" };
      case "Machine Learning": return { bg: "bg-rose-500/20 text-rose-800 border-rose-500/30", symbol: "ML" };
      case "Scikit-learn": return { bg: "bg-amber-600/20 text-amber-900 border-amber-600/30", symbol: "SK" };
      case "Feature Engineering": return { bg: "bg-violet-500/20 text-violet-800 border-violet-500/30", symbol: "FE" };
      case "Analyse de Données & Modélisation": return { bg: "bg-pink-500/20 text-pink-800 border-pink-500/30", symbol: "Da" };
      case "Git & GitHub": return { bg: "bg-red-500/20 text-red-800 border-red-500/30", symbol: "Git" };
      case "Docker": return { bg: "bg-blue-400/20 text-blue-800 border-blue-400/30", symbol: "Doc" };
      case "Linux & Systèmes": return { bg: "bg-yellow-500/20 text-yellow-900 border-yellow-500/30", symbol: " Tux" };
      case "Architecture Logicielle": return { bg: "bg-emerald-600/20 text-emerald-900 border-emerald-600/30", symbol: "Arch" };
      case "API REST & Intégrations": return { bg: "bg-indigo-600/20 text-indigo-900 border-indigo-600/30", symbol: "API" };
      default: return { bg: "bg-gray-500/20 text-gray-800 border-gray-500/30", symbol: "Dev" };
    }
  };

  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory = selectedCategory === 'Tous' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
          Expertise & Maîtrise Technique
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1c1917] tracking-tight font-serif">
          Compétences & Logos Spécifiques
        </h1>
        <p className="text-sm sm:text-base text-[#57534e] leading-relaxed">
          Chaque technologie dispose de son identité visuelle dédiée, reflétant une maîtrise approfondie des outils de pointe.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1c1917] text-white shadow-md'
                  : 'bg-[#ede8dc] border border-[#e2d8c5] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e2d8c5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78716c]" />
          <input
            type="text"
            placeholder="Rechercher une compétence..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/70 border border-[#e2d8c5] text-[#1c1917] text-xs placeholder:text-[#78716c] focus:outline-none focus:border-[#c29b61]"
          />
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill, idx) => {
          const badge = getSkillBadge(skill.name);
          return (
            <div 
              key={idx}
              className="p-6 rounded-[2rem] bg-[#f0ebd9] border border-[#e2d8c5] shadow-xl hover:border-[#c29b61]/60 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center font-mono font-extrabold text-base shadow-sm group-hover:scale-110 transition-transform ${badge.bg}`}>
                    {badge.symbol}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/70 text-[#8c6747] border border-[#e2d8c5]">
                    {skill.level}%
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono text-[#8c6747] mb-1">{skill.category}</div>
                  <h3 className="text-xl font-bold text-[#1c1917] mb-2 font-serif">{skill.name}</h3>
                  <p className="text-xs text-[#57534e] leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="pt-6">
                <div className="w-full h-2 rounded-full bg-[#e2d8c5] overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-[#c29b61] to-[#8c6747] transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSkills.length === 0 && (
        <div className="text-center py-20 text-[#78716c]">
          Aucune compétence ne correspond à votre recherche.
        </div>
      )}
    </div>
  );
};
