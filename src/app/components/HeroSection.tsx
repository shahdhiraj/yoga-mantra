import React, { useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import svgPaths from "./HeroSectionIcons";
import { imgRectangle2131 } from "./HeroSectionLogos";

gsap.registerPlugin(ScrollTrigger);

const frameModules = import.meta.glob('../../frame/*.jpg', { eager: true });
const frameUrls = Object.keys(frameModules).sort().map(key => (frameModules[key] as any).default as string);

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="17" viewBox="0 0 19.981 18.1327" fill="none" className={className}>
      <path d={svgPaths.p7c56e00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      <path d={svgPaths.p542cee0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

/* ───── Floating Particles ───── */
function FloatingParticles() {
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="hero-particle absolute rounded-full bg-white/30"
          style={{
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            left: `${Math.random() * 100}%`,
            top: `${60 + Math.random() * 35}%`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

/* ───── Admission Badge ───── */
function AdmissionBadge() {
  return (
    <div className="hero-badge flex items-center bg-[rgba(15,78,40,0.1)] rounded-[250px] px-3 py-1.5 gap-2">
      <div className="relative flex items-center justify-center w-4 h-4">
        <div className="absolute w-4 h-4 rounded-full bg-[rgba(15,78,40,0.25)] animate-ping" style={{ animationDuration: '2s' }} />
        <div className="w-2.5 h-2.5 rounded-full bg-[#0f4e28]" />
      </div>
      <span className="font-['Inter',sans-serif] text-[#0f4e28] text-[14px] tracking-[-0.56px]">
        Open for New Admissions
      </span>
    </div>
  );
}

/* ───── Word-by-Word Title ───── */
function HeroTitle() {
  const words = [
    { text: "Reconnect", color: "text-[#619db0]" },
    { text: "with", color: "text-[#0f4e28]" },
    { text: "Yourself,", color: "text-[#619db0]" },
    { text: "Surrounded", color: "text-[#0f4e28]" },
    { text: "by", color: "text-[#0f4e28]" },
    { text: "Nature", color: "text-[#0f4e28]" },
  ];

  const handleWordHover = (e: React.MouseEvent<HTMLSpanElement>) => {
    gsap.to(e.currentTarget, {
      y: -5,
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
      yoyo: true,
      repeat: 1,
    });
  };

  return (
    <h1 className="font-['Instrument_Serif',serif] text-[38px] sm:text-[52px] md:text-[88px] leading-[1.05] tracking-[-1.76px] text-[#0f4e28] flex flex-wrap justify-center gap-x-[8px] sm:gap-x-[12px] md:gap-x-[16px]">
      {words.map((w, i) => (
        <span key={i} className="overflow-hidden inline-block pb-2 pr-4 -mr-4">
          <span
            onMouseEnter={handleWordHover}
            className={`hero-title-word inline-block ${w.color} cursor-default`}
            style={{ opacity: 0 }}
          >
            {w.text}
          </span>
        </span>
      ))}
    </h1>
  );
}

/* ───── Hero Content ───── */
function HeroContent() {
  const ctaRef = useRef<HTMLButtonElement>(null);

  // CTA hover micro-interaction
  const handleCtaEnter = useCallback(() => {
    gsap.to(ctaRef.current, { scale: 1.05, duration: 0.3, ease: "power2.out" });
    gsap.to(".cta-arrow", { x: 4, duration: 0.3, ease: "power2.out" });
  }, []);

  const handleCtaLeave = useCallback(() => {
    gsap.to(ctaRef.current, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "elastic.out(1, 0.3)" });
    gsap.to(".cta-arrow", { x: 0, duration: 0.4, ease: "power3.out" });
  }, []);

  const handleCtaMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(ctaRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.4,
      ease: "power2.out"
    });
  }, []);

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8">
      <div className="flex flex-col items-center gap-4 max-w-[750px] w-full">
        <AdmissionBadge />
        <HeroTitle />

        <p
          className="hero-subhead font-['Inter',sans-serif] text-[15px] sm:text-[18px] leading-[1.4] tracking-[-0.72px] text-black px-4"
          style={{ opacity: 0 }}
        >
          Find inner peace, restore balance, and embrace a healthier lifestyle.
        </p>

        <button
          ref={ctaRef}
          onMouseEnter={handleCtaEnter}
          onMouseLeave={handleCtaLeave}
          onMouseMove={handleCtaMove}
          onClick={() => window.location.href = '/book'}
          className="hero-cta mt-2 flex justify-center items-center gap-3 bg-[#0f4e28] text-white font-['Inter',sans-serif] text-[16px] tracking-[-0.64px] rounded-[15px] px-8 py-3.5 shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.25)] transition-colors duration-300 hover:opacity-90 whitespace-nowrap"
          style={{ opacity: 0 }}
        >
          Get Started Now
          <ArrowIcon className="cta-arrow" />
        </button>

        <div
          className="hero-trust flex flex-col items-center gap-2 mt-4 w-full"
          style={{ opacity: 0 }}
        >
          <p className="font-['Inter',sans-serif] text-[14px] leading-[1.4] tracking-[-0.56px] text-black">
            We've been trusted by founder from
          </p>
          <div
            className="h-[30px] sm:h-[42px] w-full max-w-[728px] bg-black"
            style={{
              maskImage: `url('${imgRectangle2131}')`,
              WebkitMaskImage: `url('${imgRectangle2131}')`,
              maskRepeat: "no-repeat",
              maskSize: "contain",
              maskPosition: "center",
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ───── Main Component ───── */
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const xPos = (clientX / window.innerWidth - 0.5) * 30;
    const yPos = (clientY / window.innerHeight - 0.5) * 30;
    
    gsap.to(".hero-parallax", {
      x: xPos,
      y: yPos,
      duration: 1,
      ease: "power2.out",
      stagger: 0.05
    });
  }, []);

  useGSAP(() => {
    /* ── Canvas Frame Setup ── */
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: HTMLImageElement[] = [];
    let loadedCount = 0;
    const frameObj = { frame: 0 };
    const maxFrames = frameUrls.length - 1;

    const render = (index: number) => {
      const img = images[index];
      if (!img) return;
      
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(Math.round(frameObj.frame));
    };

    window.addEventListener("resize", resize);

    frameUrls.forEach((url, i) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          resize(); // Draw first frame when ready
        }
      };
      img.src = url;
      images[i] = img;
    });

    /* ── Hero Entrance Timeline ── */
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 2.2 });

    // Background cinematic zoom
    tl.fromTo(".hero-canvas-container",
      { scale: 1.12 },
      { scale: 1, duration: 2, ease: "power2.out" },
      0
    )
    // Atmospheric layers
    .fromTo(".hero-atmosphere",
      { opacity: 0 },
      { opacity: 1, duration: 1.8 },
      0.3
    )
    .fromTo(".hero-fog",
      { opacity: 0, x: -40 },
      { opacity: 0.6, x: 0, duration: 2, ease: "power1.out" },
      0.5
    )
    // Badge
    .fromTo(".hero-badge",
      { opacity: 0, y: 15, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1 },
      0.6
    )
    // Word-by-word title reveal
    .fromTo(".hero-title-word",
      { opacity: 0, y: 25, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
      }, 0.8)
    // Subheadline
    .fromTo(".hero-subhead",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
      }, 1.4)
    // CTA button
    .fromTo(".hero-cta",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, 1.8)
    // Trust logos
    .fromTo(".hero-trust",
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
      }, 2.2);

    /* ── Floating particles ── */
    gsap.utils.toArray<HTMLElement>(".hero-particle").forEach((p) => {
      gsap.to(p, {
        opacity: () => 0.15 + Math.random() * 0.35,
        y: () => -(80 + Math.random() * 160),
        x: () => -30 + Math.random() * 60,
        duration: () => 6 + Math.random() * 8,
        repeat: -1,
        delay: () => Math.random() * 5,
        ease: "none",
      });
    });

    /* ── Frame Scrubbing & Pinning ── */
    gsap.to(frameObj, {
      frame: maxFrames,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=250%",
        scrub: 0.5,
        pin: true,
        onUpdate: () => render(Math.round(frameObj.frame))
      }
    });

    // Content fades out on scroll for cinematic handoff
    gsap.to(".hero-content-fade", {
      opacity: 0,
      y: -40,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=100%",
        scrub: true,
      },
    });

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="hero-section relative w-full h-screen overflow-hidden bg-gradient-to-b from-white to-[#bcd5e7]"
    >
      {/* Background Canvas Sequence */}
      <div className="absolute inset-0 z-0 overflow-hidden hero-canvas-container will-change-transform">
        <canvas
          ref={canvasRef}
          className="hero-parallax w-full h-full block"
        />
      </div>

      {/* Fog / Atmosphere Layer */}
      <div
        className="hero-fog absolute inset-0 z-[1] pointer-events-none"
        style={{
          opacity: 0,
          background: 'linear-gradient(180deg, transparent 40%, rgba(255,255,255,0.15) 70%, rgba(255,255,255,0.35) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Atmospheric haze */}
      <div
        className="hero-atmosphere hero-parallax absolute inset-0 z-[1] pointer-events-none"
        style={{
          opacity: 0,
          background: 'radial-gradient(ellipse at 50% 80%, rgba(188,213,231,0.2) 0%, transparent 70%)',
          scale: 1.1,
        }}
        aria-hidden="true"
      />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Gradient overlay — strengthened so headline text is legible against the video frames */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.80) 40%, rgba(255,255,255,0.05) 100%)' }} />



      {/* Hero Content with scroll fade — z-10 keeps it above gradient overlay */}
      <div className="hero-content-fade absolute inset-0 z-10">
        <HeroContent />
      </div>
    </div>
  );
}
