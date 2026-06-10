import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AboutSection } from '../components/AboutSection';
import { GallerySection } from '../components/GallerySection';

function AboutHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.about-hero-text', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative pt-40 pb-20 px-8 bg-[#f5f8f6] flex flex-col items-center justify-center text-center">
      <div className="max-w-3xl">
        <h1 className="about-hero-text font-['Instrument_Serif',serif] text-[64px] leading-[1.1] text-[#0f4e28] mb-6">
          Our Philosophy is Simple: Reconnect with Nature.
        </h1>
        <p className="about-hero-text font-['Inter',sans-serif] text-[18px] text-[#3a5240] leading-relaxed mb-8">
          We believe that true healing begins when we step away from the noise of the modern world and immerse ourselves in the quiet, restorative rhythms of the natural environment. Our retreat is a sanctuary designed to help you rediscover your balance.
        </p>
        <button 
          onClick={() => window.location.href = '/course'}
          className="about-hero-text bg-[#0f4e28] text-white font-['Inter',sans-serif] text-[16px] tracking-[-0.64px] rounded-[15px] px-8 py-3.5 shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.25)] hover:opacity-90 transition-all duration-300 hover:scale-[1.03] whitespace-nowrap"
        >
          View classes
        </button>
      </div>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      <AboutHero />
      <div className="pt-10">
        <AboutSection />
      </div>
      <GallerySection />
    </div>
  );
}
