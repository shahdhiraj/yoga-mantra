import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Animate text/logo in
    tl.fromTo(".preloader-text", 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    )
    // Optional: a little breathing scale effect
    .to(".preloader-text", {
      scale: 1.05,
      duration: 1.2,
      ease: "sine.inOut"
    }, "-=0.2")
    .to(".preloader-text", {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: "power2.in"
    })
    // Slide up the container to reveal the site
    .to(containerRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "power4.inOut",
      onComplete: () => {
        if (containerRef.current) containerRef.current.style.display = 'none';
      }
    });
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[9999] bg-[#0f4e28] flex items-center justify-center overflow-hidden"
    >
      <div className="preloader-text text-white font-['Instrument_Serif',serif] text-4xl sm:text-6xl md:text-7xl tracking-[-0.02em] text-center px-4 leading-tight">
        <span>Breathe In.</span>
        <br className="sm:hidden" />
        <span className="hidden sm:inline"> </span>
        <span>Breathe Out.</span>
      </div>
    </div>
  );
}
