import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PROFILE } from './data/profile';
import Preloader from './components/Preloader';
import LiveBackground from './components/LiveBackground';
import ElectricCursor from './components/ElectricCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCarousel from './components/ProjectCarousel';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import ExperienceTimeline from './components/ExperienceTimeline';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [portraitSrc, setPortraitSrc] = useState<string | null>(PROFILE.portraitUrl);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-white overflow-x-clip">
        <Preloader />
        <LiveBackground />
        <ElectricCursor />
        <Navbar />

        <main className="relative z-10">
          <Hero
            portraitSrc={portraitSrc}
            onPortraitUpload={setPortraitSrc}
          />
          <ProjectCarousel />
          <About portraitSrc={portraitSrc} />
          <Skills />
          <Certifications />
          <ExperienceTimeline />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
