import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Sparkles, Heart } from 'lucide-react';
import { profileData } from '../../data/profile';

export const Footer: React.FC = () => {
  const [lubumbashiTime, setLubumbashiTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('fr-FR', {
          timeZone: 'Africa/Lubumbashi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        setLubumbashiTime(formatter.format(new Date()));
      } catch {
        setLubumbashiTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#ede8dc] border-t border-[#e2d8c5] pt-16 pb-12 text-[#57534e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#d8ccb8]">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c29b61] to-[#8c6747] flex items-center justify-center text-white font-bold text-sm font-mono">
                NM
              </div>
              <span className="text-[#1c1917] font-bold tracking-wider">NGWEJ MULAP JUNIOR</span>
            </div>
            <p className="text-sm text-[#78716c] leading-relaxed max-w-sm">
              Étudiant en BAC 3 en Intelligence Artificielle. Conception de systèmes intelligents, architecture logicielle et ingénierie backend à Lubumbashi, RDC.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#8c6747] font-mono">
              <MapPin className="w-3.5 h-3.5" />
              <span>Lubumbashi, Haut-Katanga, RDC</span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <h4 className="text-[#1c1917] font-semibold text-sm tracking-wider uppercase font-mono">Connexion & Réseaux</h4>
            <div className="flex flex-col space-y-2 text-sm">
              <a 
                href={profileData.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#1c1917] transition-colors"
              >
                <Github className="w-4 h-4 text-[#8c6747]" />
                <span>GitHub (junior3658)</span>
              </a>
              <a 
                href={profileData.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#1c1917] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#8c6747]" />
                <span>LinkedIn Pro</span>
              </a>
              <a 
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-2.5 hover:text-[#1c1917] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#8c6747]" />
                <span>{profileData.email}</span>
              </a>
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <h4 className="text-[#1c1917] font-semibold text-sm tracking-wider uppercase font-mono">Heure Locale (Lubumbashi)</h4>
            <div className="p-4 rounded-2xl bg-white/70 border border-[#d8ccb8] font-mono text-xl text-[#8c6747] flex items-center justify-between shadow-inner">
              <span>{lubumbashiTime || '--:--:--'}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-ping"></span>
            </div>
            <p className="text-xs text-[#78716c]">
              Disponible pour opportunités de stages avancés et projets collaboratifs en IA.
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716c] font-mono">
          <div>
            © {new Date().getFullYear()} Ngwej Mulap Junior. Tous droits réservés.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Construit avec</span>
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            <span>à Lubumbashi, RDC</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
