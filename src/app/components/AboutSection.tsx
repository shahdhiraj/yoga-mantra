import { useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Leaf, Award, Sunrise, HeartHandshake, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const pillars = [
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Rooted in Nature",
      body: "Every session takes place in open-air pavilions surrounded by ancient forest, flowing streams, and mountain air that clears the mind instantly.",
      offset: "translate-y-0",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Expert Guidance",
      body: "Our instructors hold 500-hour certifications and bring decades of study across Hatha, Vinyasa, Yin, and somatic movement traditions.",
      offset: "sm:translate-y-12",
    },
    {
      icon: <Sunrise className="w-6 h-6" />,
      title: "Holistic Recovery",
      body: "Beyond yoga, we offer Ayurvedic nutrition, breathwork labs, cold-water immersion, and restorative sleep programmes.",
      offset: "translate-y-0",
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Small Cohorts",
      body: "We cap every retreat at 12 participants so each person receives personalised attention and the retreat feels like a gathering of friends.",
      offset: "sm:translate-y-12",
    },
  ];

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Section label
      gsap.fromTo(".about-label",
        { opacity: 0, y: 15 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: ".about-label", start: "top 88%" },
        }
      );

      // Word-by-word heading reveal
      gsap.fromTo(".about-heading-word",
        { opacity: 0, y: 25, filter: "blur(8px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 1, stagger: 0.09, ease: "power4.out",
          scrollTrigger: { trigger: ".about-heading", start: "top 85%" },
        }
      );

      // Body text slides from left
      gsap.fromTo(".about-body",
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".about-body", start: "top 85%" },
        }
      );

      // CTA link
      gsap.fromTo(".about-cta",
        { opacity: 0, y: 15 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".about-cta", start: "top 90%" },
        }
      );

      // Cards stagger in
      gsap.fromTo(".about-card",
        { opacity: 0, y: 50, filter: "blur(4px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 0.9, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: ".about-cards-grid", start: "top 80%" },
        }
      );
    });

    // Mobile fallback — simpler animations
    mm.add("(max-width: 767px)", () => {
      // Reveal text elements on mobile safely using fromTo
      gsap.fromTo([".about-label", ".about-heading-word", ".about-body", ".about-cta"],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: ".about-label", start: "top 90%" },
        }
      );

      gsap.fromTo(".about-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1,
          scrollTrigger: { trigger: ".about-cards-grid", start: "top 85%" },
        }
      );
    });
  }, { scope: sectionRef });

  // Card 3D tilt
  const handleCardMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    gsap.to(card, {
      rotateY: x * 8,
      rotateX: -y * 8,
      y: -5,
      scale: 1.02,
      boxShadow: "0 25px 50px -12px rgba(15,78,40,0.15)",
      borderColor: "rgba(15,78,40,0.2)",
      duration: 0.4,
      ease: "power2.out",
    });
    
    const iconContainer = card.querySelector('.icon-container');
    if (iconContainer) {
      gsap.to(iconContainer, { scale: 1.1, backgroundColor: "#0f4e28", color: "white", duration: 0.3 });
    }
  }, []);

  const handleCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      scale: 1,
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
      borderColor: "rgba(15,78,40,0.06)",
      duration: 0.6,
      ease: "power3.out",
    });

    const iconContainer = card.querySelector('.icon-container');
    if (iconContainer) {
      gsap.to(iconContainer, { scale: 1, backgroundColor: "#f0f5f2", color: "#3a5240", duration: 0.5 });
    }
  }, []);

  const headingText = "Where stillness becomes strength.";
  const headingWords = headingText.split(" ");

  return (
    <section id="about" ref={sectionRef} className="bg-[#f7f4ef] py-16 lg:py-24 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <span className="about-label inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4" style={{ opacity: 0 }}>
            Our Philosophy
          </span>
          <h2 className="about-heading font-['Instrument_Serif',serif] text-[42px] md:text-[56px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] mb-6 flex flex-wrap gap-x-[14px]">
            {headingWords.map((word, i) => (
              <span key={i} className="overflow-hidden inline-block pb-1">
                <span className="about-heading-word inline-block" style={{ opacity: 0, transform: 'translateY(25px)', filter: 'blur(8px)' }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className="about-body font-['Inter',sans-serif] text-[17px] leading-[1.65] text-[#3a5240] mb-10 max-w-[460px]" style={{ opacity: 0 }}>
            Yoga Mantra was founded on a single belief — genuine renewal can only happen when body, breath, and surroundings are in harmony. Our retreats are not holidays; they are transitions.
          </p>
          <a
            href="#classes"
            className="about-cta group inline-flex items-center gap-3 font-['Inter',sans-serif] text-[15px] font-medium text-[#0f4e28] border border-[#0f4e28]/20 bg-white/50 backdrop-blur-sm rounded-full pl-6 pr-2 py-2 hover:bg-[#0f4e28] hover:text-white transition-all duration-500 hover:shadow-[0_8px_24px_rgba(15,78,40,0.25)]"
            style={{ opacity: 0 }}
          >
            Explore our classes
            <div className="w-10 h-10 rounded-full bg-[#f0f5f2] group-hover:bg-white/20 flex items-center justify-center transition-colors duration-500">
              <ArrowRight className="w-4 h-4 text-[#0f4e28] group-hover:text-white group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </a>
        </div>

        <div className="about-cards-grid grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pb-12 sm:pb-0" style={{ perspective: '1000px' }}>
          {pillars.map((p) => (
            <div
              key={p.title}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className={`about-card bg-white/80 backdrop-blur-md rounded-[24px] p-8 border border-[rgba(15,78,40,0.06)] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.02)] transition-all duration-300 will-change-transform cursor-default ${p.offset}`}
              style={{ opacity: 0, transformStyle: 'preserve-3d' }}
            >
              <div className="icon-container w-14 h-14 rounded-2xl bg-[#f0f5f2] text-[#3a5240] flex items-center justify-center mb-6 transition-colors duration-300">
                {p.icon}
              </div>
              <h3 className="font-['Instrument_Serif',serif] text-[24px] leading-tight text-[#0f4e28] mb-3">{p.title}</h3>
              <p className="font-['Inter',sans-serif] text-[15px] leading-[1.65] text-[#5a6b5e] font-light">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
