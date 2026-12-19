/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Skills } from './pages/Skills';
import { ProjectsPage } from './pages/ProjectsPage';
import { Contact } from './pages/Contact';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';
import { Project } from './data/projects';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'skills' | 'projects' | 'contact'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#1c1917] flex flex-col selection:bg-[#c29b61] selection:text-white transition-colors duration-300">
      {/* Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-grow">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} onSelectProject={setSelectedProject} />}
        {activeTab === 'skills' && <Skills />}
        {activeTab === 'projects' && <ProjectsPage onSelectProject={setSelectedProject} />}
        {activeTab === 'contact' && <Contact />}
      </main>

      {/* Project Detail Fullscreen Modal (GSAP Flip Reveal) */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
