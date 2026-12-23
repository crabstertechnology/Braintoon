import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArchiveSection } from './components/ArchiveSection';
import { BookReader } from './components/BookReader';
import { OrbitZeroSection } from './components/OrbitZeroSection';
import { MotionGallerySection } from './components/MotionGallerySection';
import { OutreachSection } from './components/OutreachSection';
import { ProofSection } from './components/ProofSection';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { EcosystemSection } from './components/EcosystemSection';
import { DpiitSection } from './components/DpiitSection';
import { ContactSection } from './components/ContactSection';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import { ScrollMascot } from './components/ScrollMascot';
import type { BookProject } from './data/portfolioData';

export default function App() {
  const [activeBook, setActiveBook] = useState<BookProject | null>(null);
  const [lightbox, setLightbox] = useState<{
    slides: LightboxSlide[];
    index: number | null;
    badge?: string;
  }>({ slides: [], index: null });

  const openLightbox = useCallback((slides: LightboxSlide[], index: number, badge?: string) => {
    setLightbox({ slides, index, badge });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const changeLightboxIndex = useCallback((nextIndex: number) => {
    setLightbox((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <div className="min-h-screen bg-midnight-950 text-paper-50">
      <Navbar />

      <main>
        <HeroSection />
        <ArchiveSection onOpenBook={setActiveBook} />
        <OrbitZeroSection onOpenLightbox={openLightbox} />
        <MotionGallerySection onOpenLightbox={openLightbox} />
        <OutreachSection onOpenLightbox={openLightbox} />
        <ProofSection onOpenLightbox={openLightbox} />
        <AboutSection />
        <CapabilitiesSection />
        <EcosystemSection />
        <DpiitSection onOpenLightbox={openLightbox} />
      </main>

      <ContactSection />

      {/* Fullscreen Digital Book Reader for all 27 projects */}
      <BookReader book={activeBook} onClose={() => setActiveBook(null)} />

      {/* Shared Fullscreen Image & Video Lightbox */}
      <LightboxModal
        slides={lightbox.slides}
        index={lightbox.index}
        badge={lightbox.badge}
        onClose={closeLightbox}
        onChangeIndex={changeLightboxIndex}
      />

      {/* Playful touring comic-fact mascot (hides when reading a book or viewing fullscreen) */}
      <ScrollMascot hidden={Boolean(activeBook) || lightbox.index !== null} />
    </div>
  );
}
