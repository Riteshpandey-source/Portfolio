import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SelectedWork from './components/SelectedWork';
import DesignApproach from './components/DesignApproach';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F1EC]">
      {/* Subtle tactile film grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <SelectedWork onSelectProject={setSelectedProject} />
        <DesignApproach />
        <Skills />
      </main>

      <Contact />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
