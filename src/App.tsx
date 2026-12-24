import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { ArchiveSection } from './components/ArchiveSection';
import { BookReader } from './components/BookReader';
import { WorksSection } from './components/WorksSection';
import { FeedbackSection } from './components/FeedbackSection';
import { ContactSection } from './components/ContactSection';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import { ScrollMascot } from './components/ScrollMascot';
import type { BookProject } from './data/portfolioData';

export default function App() {
  const [activeBook, setActiveBook] = useState<BookProject | null>(null);
  const [bookPopupOpen, setBookPopupOpen] = useState(false);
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
        {/* 01 — HOME */}
        <HeroSection />
        {/* 02 — ABOUT US */}
        <AboutSection />
        {/* 03 — WHAT WE DO */}
        <WhatWeDoSection />
        {/* 04 — OUR PRODUCTS */}
        <ArchiveSection onOpenBook={setActiveBook} onPopupChange={setBookPopupOpen} />
        {/* 05 — OUR WORK */}
        <WorksSection onOpenLightbox={openLightbox} />
        {/* FEEDBACK (Horizontal Auto-Scroll) */}
        <FeedbackSection onOpenLightbox={openLightbox} />
      </main>

      {/* 06 — CONTACT US, ENQUIRY */}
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

      {/* Touring BrainToon logo companion */}
      <ScrollMascot hidden={Boolean(activeBook) || bookPopupOpen || lightbox.index !== null} />
    </div>
  );
}
