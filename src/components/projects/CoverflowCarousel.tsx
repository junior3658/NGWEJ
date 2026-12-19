import React, { useState, useEffect } from 'react';
import { Project } from '../../data/projects';
import { ChevronLeft, ChevronRight, Sparkles, ExternalLink, ArrowUpRight, Code, Cpu } from 'lucide-react';

interface CoverflowCarouselProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const CoverflowCarousel: React.FC<CoverflowCarouselProps> = ({ projects, onSelectProject }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  // Auto-advance every 2 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearInterval(interval);
  }, [isPaused, projects.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [projects.length]);

  const activeProject = projects[currentIndex];

  return (
    <div 
      className="relative w-full py-12 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background ambient dynamic glow adapting to active project */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r ${activeProject.accentColor} opacity-25 rounded-full blur-3xl pointer-events-none transition-all duration-700`} />

      {/* Carousel Container */}
      <div 
        className="relative max-w-6xl mx-auto px-4 h-[500px] sm:h-[540px] flex items-center justify-center perspective-1000"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {projects.map((project, index) => {
          const offset = index - currentIndex;
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;

          let translateX = offset * 290;
          let translateZ = -absOffset * 120;
          let rotateY = offset * -25;
          let opacity = 1 - absOffset * 0.35;
          let zIndex = 10 - absOffset;

          if (absOffset > 2) {
            opacity = 0;
            zIndex = 0;
          }

          if (window.innerWidth < 640) {
            translateX = offset * 180;
            translateZ = -absOffset * 80;
            rotateY = offset * -15;
          }

          return (
            <div
              key={project.id}
              onClick={() => {
                if (isActive) {
                  onSelectProject(project);
                } else {
                  setCurrentIndex(index);
                }
              }}
              style={{
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`,
                opacity: opacity <= 0 ? 0 : opacity,
                zIndex: zIndex,
                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`absolute w-[300px] sm:w-[390px] h-[440px] sm:h-[480px] rounded-[2rem] p-6 flex flex-col justify-between cursor-pointer border backdrop-blur-xl transition-shadow duration-300 ${
                isActive 
                  ? 'bg-[#f0ebd9] border-[#c29b61] shadow-2xl shadow-[#c29b61]/30 ring-2 ring-[#c29b61]/30' 
                  : 'bg-[#ede8dc]/80 border-[#e2d8c5] shadow-xl'
              }`}
            >
              {/* Top info */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#c29b61]/20 text-[#8c6747] border border-[#c29b61]/30">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-[#78716c]">
                    0{index + 1} / 0{projects.length}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#1c1917] mb-1 font-serif">
                  {project.title}
                </h3>
                <p className="text-xs text-[#57534e] line-clamp-1 mb-3">
                  {project.subtitle}
                </p>
              </div>

              {/* Middle visual composition (Real screenshot if available) */}
              <div className={`relative h-36 rounded-2xl overflow-hidden shadow-inner border border-white/20 group`}>
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${project.accentColor} p-4 flex flex-col justify-between text-white`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white">
                  <span className="text-[10px] font-mono bg-black/50 px-2 py-0.5 rounded backdrop-blur-md">
                    {project.status}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              </div>

              {/* Bottom action */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-[#8c6747] font-semibold">
                  {isActive ? 'Cliquez pour voir les détails' : 'Sélectionner'}
                </span>
                <div className="w-8 h-8 rounded-full bg-[#e2d8c5] flex items-center justify-center text-[#1c1917]">
                  <Sparkles className="w-3.5 h-3.5 text-[#c29b61]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-[#ede8dc] hover:bg-[#e2d8c5] border border-[#d8ccb8] text-[#1c1917] transition-all hover:scale-110 active:scale-95 focus:outline-none shadow-sm"
          aria-label="Projet précédent"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#ede8dc] border border-[#d8ccb8] font-mono text-xs text-[#57534e]">
          <span>{currentIndex + 1}</span>
          <span className="text-[#a89f91]">/</span>
          <span>{projects.length}</span>
          <span className="ml-2 text-[10px] text-[#c29b61] font-bold">({isPaused ? 'Pause' : 'Auto 2s'})</span>
        </div>

        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-[#ede8dc] hover:bg-[#e2d8c5] border border-[#d8ccb8] text-[#1c1917] transition-all hover:scale-110 active:scale-95 focus:outline-none shadow-sm"
          aria-label="Projet suivant"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
