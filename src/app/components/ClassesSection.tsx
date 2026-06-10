import React, { useRef, useCallback } from "react";
import { Link } from 'react-router';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const classes = [
  {
    tag: "All levels",
    title: "Morning Vinyasa Flow",
    duration: "75 min",
    schedule: "Daily · 6:30 AM",
    description: "Greet the day with breath-linked movement. This energising flow builds heat through sun salutations and standing sequences, leaving you clear-headed and open.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop&auto=format",
    color: "bg-[#eaf2ee]",
  },
  {
    tag: "Intermediate",
    title: "Forest Yin & Meditation",
    duration: "90 min",
    schedule: "Mon / Wed / Fri · 5:00 PM",
    description: "Long-held passive postures release deep fascial tension while forest sounds guide you inward. Closes with a 20-minute silent sit.",
    image: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=600&h=400&fit=crop&auto=format",
    color: "bg-[#dcedf5]",
  },
  {
    tag: "Beginner-friendly",
    title: "Restorative & Breathwork",
    duration: "60 min",
    schedule: "Tue / Thu / Sat · 7:00 PM",
    description: "Fully supported poses using bolsters and blankets restore the nervous system. Paired with guided pranayama to activate the parasympathetic response.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop&auto=format",
    color: "bg-[#f5f0e8]",
  },
  {
    tag: "Advanced",
    title: "Ashtanga Mysore",
    duration: "120 min",
    schedule: "Mon – Sat · 5:30 AM",
    description: "Self-paced practice with one-on-one adjustments from our lead teacher. Students work through their own sequence at their own pace.",
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=600&h=400&fit=crop&auto=format",
    color: "bg-[#eaf2ee]",
  },
  {
    tag: "All levels",
    title: "Aerial Silk Yoga",
    duration: "60 min",
    schedule: "Sat / Sun · 10:00 AM",
    description: "Suspended in silk hammocks, you'll decompress the spine, build core strength, and experience inversions with full support — joyful and transformative.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop&auto=format",
    color: "bg-[#dcedf5]",
  },
  {
    tag: "All levels",
    title: "Sunset Sound Bath",
    duration: "45 min",
    schedule: "Daily · 6:45 PM",
    description: "Tibetan singing bowls, crystal resonators, and gentle gongs wash over you as the sun sets behind the mountains. No movement required.",
    image: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=600&h=400&fit=crop&auto=format",
    color: "bg-[#f5f0e8]",
  },
];

export function ClassesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Section heading
    gsap.fromTo(".classes-label",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".classes-label", start: "top 88%" },
      }
    );

    // Word-by-word heading
    gsap.fromTo(".classes-heading-word",
      { opacity: 0, y: 25, filter: "blur(8px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: ".classes-heading", start: "top 85%" },
      }
    );

    // Description
    gsap.fromTo(".classes-desc",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".classes-desc", start: "top 88%" },
      }
    );

    // Cards: row-by-row stagger (3 per row)
    const cards = gsap.utils.toArray<HTMLElement>(".class-card");
    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60, filter: "blur(5px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
          delay: (i % 3) * 0.15, // stagger within row
        }
      );
    });

  }, { scope: sectionRef });

  // Card premium tilt & glow micro-interaction
  const handleCardMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const xNorm = (x / width) - 0.5;
    const yNorm = (y / height) - 0.5;
    
    gsap.to(card, {
      rotateY: xNorm * 8,
      rotateX: -yNorm * 8,
      y: -10,
      scale: 1.02,
      boxShadow: "0 30px 60px -12px rgba(15,78,40,0.15), 0 18px 36px -18px rgba(15,78,40,0.1), inset 0 1px 0 rgba(255,255,255,0.6)",
      duration: 0.4,
      ease: "power2.out",
    });
    
    // Move glow effect to follow mouse
    const glow = card.querySelector('.card-glow') as HTMLElement;
    if (glow) {
      gsap.to(glow, {
        opacity: 1,
        x: x,
        y: y,
        duration: 0.1,
      });
    }

    // Parallax image
    const img = card.querySelector('.class-card-img') as HTMLElement;
    if (img) gsap.to(img, { scale: 1.08, duration: 0.6, ease: "power2.out" });
  }, []);

  const handleCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateY: 0, rotateX: 0, y: 0, scale: 1,
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -2px rgba(0,0,0,0.05)",
      duration: 0.6, ease: "power3.out",
    });
    
    const glow = card.querySelector('.card-glow') as HTMLElement;
    if (glow) gsap.to(glow, { opacity: 0, duration: 0.6 });
    
    const img = card.querySelector('.class-card-img') as HTMLElement;
    if (img) gsap.to(img, { scale: 1, duration: 0.6, ease: "power3.out" });
  }, []);

  const headingText = "Move. Breathe. Restore.";
  const headingWords = headingText.split(" ");

  return (
    <section id="classes" ref={sectionRef} className="bg-[#fafafa] py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <span className="classes-label inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4" style={{ opacity: 0 }}>
              Our Classes
            </span>
            <h2 className="classes-heading font-['Instrument_Serif',serif] text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] flex flex-wrap gap-x-[12px]">
              {headingWords.map((word, i) => (
                <span key={i} className="overflow-hidden inline-block pb-1">
                  <span className="classes-heading-word inline-block" style={{ opacity: 0, transform: 'translateY(25px)', filter: 'blur(8px)' }}>
                    {word}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <p className="classes-desc font-['Inter',sans-serif] text-[16px] leading-[1.6] text-[#5a6b5e] max-w-[320px] pb-2" style={{ opacity: 0 }}>
            Six disciplines, one intention — helping you come home to yourself. Explore our thoughtfully curated sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '1200px' }}>
          {classes.map((cls) => (
            <Link
              to="/book"
              key={cls.title}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className={`class-card group rounded-[28px] overflow-hidden ${cls.color} flex flex-col will-change-transform cursor-pointer relative shadow-sm border border-white/40 block`}
              style={{ opacity: 0, transformStyle: 'preserve-3d', backfaceVisibility: 'hidden', textDecoration: 'none' }}
            >
              {/* Dynamic Glow Element */}
              <div 
                className="card-glow absolute left-0 top-0 w-[400px] h-[400px] pointer-events-none opacity-0 z-10" 
                style={{ 
                  background: 'radial-gradient(circle closest-side, rgba(255,255,255,0.7) 0%, transparent 100%)', 
                  mixBlendMode: 'soft-light',
                  transform: 'translate(-50%, -50%)', 
                }}
              />

              {/* Premium Image Container */}
              <div className="relative h-[220px] overflow-hidden p-2.5 pb-0">
                <div className="w-full h-full rounded-[20px] overflow-hidden relative shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]">
                  <img
                    src={cls.image}
                    alt={cls.title}
                    className="class-card-img w-full h-full object-cover will-change-transform transform-gpu"
                  />
                  {/* Subtle dark overlay that fades on hover */}
                  <div className="absolute inset-0 bg-[#0f4e28]/10 group-hover:bg-transparent transition-colors duration-700 ease-out z-10"></div>
                </div>
                {/* Glassmorphic Tag */}
                <span className="absolute top-6 left-6 bg-white/80 backdrop-blur-md text-[#0f4e28] font-['Inter',sans-serif] text-[11px] font-semibold uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-white/50 z-20">
                  {cls.tag}
                </span>
              </div>
              
              {/* Card Content */}
              <div className="p-7 pt-6 flex flex-col flex-1 relative z-20">
                <h3 className="font-['Instrument_Serif',serif] text-[28px] leading-[1.1] text-[#0f4e28] mb-3 group-hover:text-[#0a351b] transition-colors duration-300">
                  {cls.title}
                </h3>
                
                {/* Icon Info Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
                  <div className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#619db0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    <span className="font-['Inter',sans-serif] text-[13px] font-medium text-[#4a6b5e]">{cls.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#619db0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    <span className="font-['Inter',sans-serif] text-[13px] font-medium text-[#4a6b5e]">{cls.schedule}</span>
                  </div>
                </div>
                
                <p className="font-['Inter',sans-serif] text-[15px] leading-[1.65] text-[#3a5240] flex-1 opacity-90 font-light line-clamp-2">
                  {cls.description}
                </p>
                
                {/* Animated Footer Action */}
                <div className="mt-6 pt-5 border-t border-[rgba(15,78,40,0.06)] flex items-center justify-between group-hover:border-[rgba(15,78,40,0.12)] transition-colors duration-300">
                  <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#0f4e28]">
                    Book this class
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/60 border border-white/80 flex items-center justify-center text-[#0f4e28] group-hover:bg-[#0f4e28] group-hover:text-white group-hover:border-[#0f4e28] group-hover:shadow-[0_4px_12px_rgba(15,78,40,0.25)] transition-all duration-300 transform group-hover:-rotate-45">
                    <svg className="w-4 h-4 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
