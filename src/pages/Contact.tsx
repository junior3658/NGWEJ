import React, { useState } from 'react';
import { profileData } from '../data/profile';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, Sparkles } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-emerald-600/20 text-emerald-800 border border-emerald-600/30">
          Entrer en Contact
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1c1917] tracking-tight font-serif">
          Discutons de vos Projets & Collaborations
        </h1>
        <p className="text-sm sm:text-base text-[#57534e] leading-relaxed">
          Que ce soit pour une opportunité de stage, un projet d'intelligence artificielle ou une collaboration technique, je suis à votre écoute.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-[2rem] bg-[#f0ebd9] border border-[#e2d8c5] shadow-xl space-y-6">
            <h3 className="text-xl font-bold text-[#1c1917] mb-2 font-serif">Coordonnées & Liens</h3>
            <p className="text-xs sm:text-sm text-[#57534e]">
              Basé à Lubumbashi, République démocratique du Congo. Disponible pour des collaborations sur place ou à distance.
            </p>

            <div className="space-y-4 pt-4">
              <a 
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 border border-[#e2d8c5] hover:border-[#c29b61] transition-all group shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-[#c29b61]/15 flex items-center justify-center text-[#8c6747] group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#78716c] font-mono">E-mail Professionnel</div>
                  <div className="text-sm font-bold text-[#1c1917]">{profileData.email}</div>
                </div>
              </a>

              <a 
                href={profileData.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 border border-[#e2d8c5] hover:border-[#c29b61] transition-all group shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-[#c29b61]/15 flex items-center justify-center text-[#8c6747] group-hover:scale-110 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#78716c] font-mono">GitHub</div>
                  <div className="text-sm font-bold text-[#1c1917]">junior3658</div>
                </div>
              </a>

              <a 
                href={profileData.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 border border-[#e2d8c5] hover:border-[#c29b61] transition-all group shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-[#c29b61]/15 flex items-center justify-center text-[#8c6747] group-hover:scale-110 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#78716c] font-mono">LinkedIn</div>
                  <div className="text-sm font-bold text-[#1c1917]">Ngwej Mulap Junior</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 border border-[#e2d8c5] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#c29b61]/15 flex items-center justify-center text-[#8c6747]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#78716c] font-mono">Localisation</div>
                  <div className="text-sm font-bold text-[#1c1917]">Lubumbashi, Haut-Katanga, RDC</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-[2rem] bg-[#f0ebd9] border border-[#e2d8c5] shadow-xl relative">
            {submitted ? (
              <div className="py-16 text-center space-y-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-600/20 border border-emerald-600/30 flex items-center justify-center text-emerald-700 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#1c1917] font-serif">Message Envoyé avec Succès !</h3>
                <p className="text-sm text-[#57534e] max-w-md mx-auto">
                  Merci pour votre message. Je vous répondrai dans les plus brefs délais à l'adresse indiquée.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#1c1917] text-white text-xs font-semibold shadow-lg hover:bg-[#292524] transition-all"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#1c1917] mb-2 font-serif">Formulaire de Contact</h3>
                  <p className="text-xs text-[#78716c]">Remplissez ce formulaire pour m'envoyer directement un message.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#57534e]">Votre Nom</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Jean Dupont"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-[#e2d8c5] text-[#1c1917] text-sm placeholder:text-[#a89f91] focus:outline-none focus:border-[#c29b61]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#57534e]">Votre Adresse E-mail</label>
                    <input
                      type="email"
                      required
                      placeholder="jean@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-[#e2d8c5] text-[#1c1917] text-sm placeholder:text-[#a89f91] focus:outline-none focus:border-[#c29b61]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#57534e]">Sujet</label>
                  <input
                    type="text"
                    required
                    placeholder="Proposition de stage, projet IA, collaboration..."
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/70 border border-[#e2d8c5] text-[#1c1917] text-sm placeholder:text-[#a89f91] focus:outline-none focus:border-[#c29b61]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#57534e]">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Décrivez votre projet ou votre demande..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/70 border border-[#e2d8c5] text-[#1c1917] text-sm placeholder:text-[#a89f91] focus:outline-none focus:border-[#c29b61] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-[#1c1917] hover:bg-[#292524] text-white font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="animate-pulse">Envoi en cours...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#c29b61]" />
                      <span>Envoyer le Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
