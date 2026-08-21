import React, { useState, useEffect, useRef } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { AudioPlayer } from './components/AudioPlayer';
import { ProgressBar } from './components/ProgressBar';

import { Screen01Envelope } from './components/screens/Screen01Envelope';
import { Screen02DearAyeesha } from './components/screens/Screen02DearAyeesha';
import { Screen03TheDate } from './components/screens/Screen03TheDate';
import { Screen04ThreeYears } from './components/screens/Screen04ThreeYears';
import { Screen05You } from './components/screens/Screen05You';
import { Screen06Us } from './components/screens/Screen06Us';
import { Screen07Ihsaan } from './components/screens/Screen07Ihsaan';
import { Screen08ThingsINeverSaid } from './components/screens/Screen08ThingsINeverSaid';
import { Screen09TheLetter } from './components/screens/Screen09TheLetter';
import { Screen10Proposal } from './components/screens/Screen10Proposal';
import { Screen11SheSaidYes } from './components/screens/Screen11SheSaidYes';
import { FinalScreenILoveYou } from './components/screens/FinalScreenILoveYou';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isProposalAccepted, setIsProposalAccepted] = useState(false);
  const [currentSection, setCurrentSection] = useState(1);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Smooth scroll to a specific section index
  const scrollToSection = (index: number) => {
    const target = sectionRefs.current[index - 1];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setTimeout(() => {
      scrollToSection(2);
    }, 600);
  };

  const handleAcceptProposal = () => {
    setIsProposalAccepted(true);
    setTimeout(() => {
      scrollToSection(11);
    }, 400);
  };

  // Scroll observer to update current section indicator
  useEffect(() => {
    if (!isEnvelopeOpen) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      sectionRefs.current.forEach((ref, index) => {
        if (ref) {
          const top = ref.offsetTop;
          const height = ref.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setCurrentSection(index + 1);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isEnvelopeOpen]);

  return (
    <div className="relative min-h-screen bg-[#0a0a0d] text-[#eae3d9] font-sans-clean bg-grain overflow-x-hidden">
      {/* Dynamic Atmospheric Canvas Particle Background */}
      <BackgroundCanvas
        currentSection={currentSection}
        isEnvelopeOpen={isEnvelopeOpen}
        isProposalAccepted={isProposalAccepted}
      />

      {/* Floating Audio Controller */}
      <AudioPlayer currentSection={currentSection} />

      {/* Vertical Progress Bar (Visible once envelope is open) */}
      {isEnvelopeOpen && (
        <ProgressBar
          currentSection={currentSection}
          totalSections={12}
          onSelectSection={scrollToSection}
        />
      )}

      {/* Main Experience Layout */}
      <main className="relative z-10">
        {/* Screen 01 — Envelope */}
        <section ref={(el) => { sectionRefs.current[0] = el; }}>
          <Screen01Envelope
            isOpen={isEnvelopeOpen}
            onOpen={handleOpenEnvelope}
          />
        </section>

        {/* Content sections revealed upon opening envelope */}
        {isEnvelopeOpen && (
          <div className="transition-opacity duration-1000">
            {/* Screen 02 — Dear Ayeesha */}
            <section ref={(el) => { sectionRefs.current[1] = el; }}>
              <Screen02DearAyeesha />
            </section>

            {/* Screen 03 — The Date */}
            <section ref={(el) => { sectionRefs.current[2] = el; }}>
              <Screen03TheDate />
            </section>

            {/* Screen 04 — Three Years */}
            <section ref={(el) => { sectionRefs.current[3] = el; }}>
              <Screen04ThreeYears />
            </section>

            {/* Screen 05 — You */}
            <section ref={(el) => { sectionRefs.current[4] = el; }}>
              <Screen05You />
            </section>

            {/* Screen 06 — Us */}
            <section ref={(el) => { sectionRefs.current[5] = el; }}>
              <Screen06Us onComplete={() => scrollToSection(7)} />
            </section>

            {/* Screen 07 — Ihsaan */}
            <section ref={(el) => { sectionRefs.current[6] = el; }}>
              <Screen07Ihsaan />
            </section>

            {/* Screen 08 — The Things I Never Said */}
            <section ref={(el) => { sectionRefs.current[7] = el; }}>
              <Screen08ThingsINeverSaid />
            </section>

            {/* Screen 09 — The Letter */}
            <section ref={(el) => { sectionRefs.current[8] = el; }}>
              <Screen09TheLetter />
            </section>

            {/* Screen 10 — The Proposal */}
            <section ref={(el) => { sectionRefs.current[9] = el; }}>
              <Screen10Proposal onAcceptProposal={handleAcceptProposal} />
            </section>

            {/* Screen 11 — She Said Yes */}
            <section ref={(el) => { sectionRefs.current[10] = el; }}>
              <Screen11SheSaidYes />
            </section>

            {/* Final Screen — I Love You */}
            <section ref={(el) => { sectionRefs.current[11] = el; }}>
              <FinalScreenILoveYou />
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
