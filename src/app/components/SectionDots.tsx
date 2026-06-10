import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export function SectionDots() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sections = ['Hero', 'About', 'Classes', 'Gallery', 'Testimonials', 'Pricing', 'Newsletter'];
  const dotsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const sectionIds = [
      '.hero-section',
      '#about',
      '#classes',
      '#gallery',
      '#testimonials',
      '#pricing',
      '#newsletter',
    ];

    sectionIds.forEach((sel, i) => {
      ScrollTrigger.create({
        trigger: sel,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveIdx(i),
        onEnterBack: () => setActiveIdx(i),
      });
    });

    // Fade in dots after hero entrance
    gsap.fromTo(dotsRef.current, { opacity: 0 }, { opacity: 1, delay: 3, duration: 1 });
  });

  return (
    <div
      ref={dotsRef}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-[998] flex flex-col gap-3 opacity-0"
      style={{ mixBlendMode: 'difference' }}
    >
      {sections.map((label, i) => (
        <button
          key={label}
          onClick={() => {
            const sels = ['.hero-section', '#about', '#classes', '#gallery', '#testimonials', '#pricing', '#newsletter'];
            const el = document.querySelector(sels[i]);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group relative flex items-center justify-end"
          aria-label={`Go to ${label}`}
        >
          <span
            className={`absolute right-5 whitespace-nowrap font-['Inter',sans-serif] text-[11px] tracking-[0.05em] uppercase transition-all duration-300 pointer-events-none ${
              i === activeIdx ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 group-hover:opacity-70 group-hover:translate-x-0'
            }`}
            style={{ color: 'white' }}
          >
            {label}
          </span>
          <span
            className={`block rounded-full transition-all duration-300 ${
              i === activeIdx
                ? 'w-3 h-3 bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]'
                : 'w-1.5 h-1.5 bg-white/40 group-hover:bg-white/70'
            }`}
          />
        </button>
      ))}
    </div>
  );
}
