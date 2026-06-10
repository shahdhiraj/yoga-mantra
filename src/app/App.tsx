import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NewsletterSection } from './components/NewsletterSection';
import { CustomCursor } from './components/CustomCursor';
import { NoiseOverlay } from './components/NoiseOverlay';
import { Preloader } from './components/Preloader';


import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import BookingPage from './pages/BookingPage';

gsap.registerPlugin(ScrollTrigger);

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setProgress(scrollHeight > 0 ? currentScroll / scrollHeight : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[999] h-[3px] pointer-events-none">
      <div
        className="h-full w-full origin-left transition-transform duration-100 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, #619db0, #0f4e28)',
        }}
      />
    </div>
  );
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      gsap.globalTimeline.timeScale(20);
    }
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      gsap.globalTimeline.timeScale(e.matches ? 20 : 1);
    };
    mq.addEventListener('change', handler);
    
    // Lenis Smooth Scrolling Setup
    const lenis = new Lenis({
      autoRaf: false, 
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      mq.removeEventListener('change', handler);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="overflow-x-hidden min-h-screen flex flex-col">
      <Preloader />
      <CustomCursor />
      <NoiseOverlay />
      <ScrollProgress />
      <Navbar />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/course" element={<CourseDetailsPage />} />
          <Route path="/book" element={<BookingPage />} />
        </Routes>
      </main>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
