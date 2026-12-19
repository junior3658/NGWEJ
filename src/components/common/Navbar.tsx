import React, { useState, useEffect } from 'react';
import { Terminal, Code, Cpu, User, Briefcase, Mail, Menu, X, Sparkles, ArrowRight } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'skills' | 'projects' | 'contact';
  setActiveTab: (tab: 'home' | 'skills' | 'projects' | 'contact') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Accueil', icon: User },
    { id: 'skills', label: 'Compétences', icon: Cpu },
    { id: 'projects', label: 'Projets', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail },
  ] as const;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#f7f5ef]/90 backdrop-blur-xl border-b border-[#e6dbc9] py-3.5 shadow-sm' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <button 
          onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#c29b61] to-[#8c6747] flex items-center justify-center text-white font-bold shadow-md shadow-[#c29b61]/20 group-hover:scale-105 transition-transform font-mono">
            NM
          </div>
          <div>
            <div className="font-extrabold text-[#1c1917] tracking-wider text-sm sm:text-base flex items-center gap-1.5">
              MR L PRODUCTION
              <span className="inline-block w-2 h-2 rounded-full bg-amber-600 animate-pulse"></span>
            </div>
            <div className="text-[11px] text-[#78716c] font-mono tracking-wide">JUNIOR NGWEJ • AI & SOFTWARE</div>
          </div>
        </button>

        {/* Desktop Nav Pill (Pinterest reference style) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#ede8dc] border border-[#e2d8c5] rounded-full p-1.5 shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  isActive 
                    ? 'bg-[#1c1917] text-[#f7f5ef] shadow-md' 
                    : 'text-[#57534e] hover:text-[#1c1917] hover:bg-[#e2d8c5]/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#c29b61]' : 'text-[#8c6747]'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => { setActiveTab('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#292524] text-white text-xs font-semibold shadow-lg shadow-black/10 transition-all hover:scale-105 group"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#c29b61] group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-[#ede8dc] border border-[#e2d8c5] text-[#1c1917] focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#f7f5ef] border-b border-[#e6dbc9] px-6 py-6 space-y-3 shadow-2xl animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-[#1c1917] text-white' 
                    : 'text-[#57534e] hover:bg-[#ede8dc]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#c29b61]" />
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#e6dbc9]">
            <button
              onClick={() => {
                setActiveTab('projects');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-xl bg-[#1c1917] text-white text-sm font-semibold text-center"
            >
              Start a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
