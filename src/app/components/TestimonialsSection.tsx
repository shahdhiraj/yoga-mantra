import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Amara Osei",
    role: "Architect, Accra",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop&auto=format",
    quote: "I arrived burned out and left with something I hadn't felt in years — genuine quiet. The Yin sessions at dusk, the cold plunge at dawn, the food. Everything was considered. I've been back twice.",
    retreat: "7-Day Deep Reset",
    rating: 5,
  },
  {
    name: "Linnea Bergström",
    role: "Product Director, Stockholm",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format",
    quote: "Yoga Mantra is the only retreat I've found that doesn't over-programme you. There's structure, but there's also silence. The Mysore room at 5:30 AM with mist over the valley — I think about it every day.",
    retreat: "10-Day Ashtanga Immersion",
    rating: 5,
  },
  {
    name: "Rafael Montoya",
    role: "Physician, Mexico City",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    quote: "As a doctor I was sceptical of wellness retreats. This changed my thinking. The breathwork protocols are evidence-informed and the instruction is genuinely high-calibre. My resting HRV improved 18 points.",
    retreat: "5-Day Breathwork & Recovery",
    rating: 5,
  },
  {
    name: "Yuki Tanaka",
    role: "Ceramicist, Kyoto",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop&auto=format",
    quote: "The sound bath on the last evening made me cry — in the best way. I left lighter. The cohort of 12 became a real community. We still meet monthly online.",
    retreat: "Weekend Sound & Stillness",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const authorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Section heading
    gsap.fromTo(".testimonial-label",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".testimonial-label", start: "top 88%" },
      }
    );

    // Word-by-word heading
    gsap.fromTo(".testimonial-heading-word",
      { opacity: 0, y: 25, filter: "blur(8px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: ".testimonial-heading", start: "top 85%" },
      }
    );

    // Card entrance
    gsap.fromTo(".testimonial-card",
      { opacity: 0, y: 40, filter: "blur(4px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".testimonial-card", start: "top 85%" },
      }
    );

    // Stars stagger
    gsap.fromTo(".testimonial-star",
      { opacity: 0, scale: 0, rotation: -30 },
      {
        opacity: 1, scale: 1, rotation: 0,
        duration: 0.5, stagger: 0.08, ease: "back.out(2)",
        scrollTrigger: { trigger: ".testimonial-card", start: "top 80%" },
      }
    );

    // Navigation dots/avatars
    gsap.fromTo(".testimonial-nav",
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".testimonial-nav", start: "top 92%" },
      }
    );
  }, { scope: sectionRef });

  // Animate quote change
  useEffect(() => {
    if (quoteRef.current && authorRef.current) {
      const tl = gsap.timeline();
      tl.fromTo(quoteRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      )
      .fromTo(authorRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.3"
      );
    }
  }, [active]);

  const headingWords = "Words from those who stayed.".split(" ");

  return (
    <section id="testimonials" ref={sectionRef} className="bg-[#0f4e28] py-24 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="testimonial-label inline-block text-[#8cc5a8] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4" style={{ opacity: 0 }}>
            Testimonials
          </span>
          <h2 className="testimonial-heading font-['Instrument_Serif',serif] text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.5px] text-white flex flex-wrap justify-center gap-x-[14px]">
            {headingWords.map((word, i) => (
              <span key={i} className="overflow-hidden inline-block pb-1">
                <span className="testimonial-heading-word inline-block" style={{ opacity: 0, transform: 'translateY(25px)', filter: 'blur(8px)' }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <div className="testimonial-card bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-3xl p-10 md:p-14 backdrop-blur-sm" style={{ opacity: 0 }}>
          <div className="flex gap-1 mb-8">
            {Array.from({ length: t.rating }).map((_, i) => (
              <span key={i} className="testimonial-star text-[#8cc5a8] text-lg inline-block" style={{ opacity: 0 }}>★</span>
            ))}
          </div>
          <blockquote ref={quoteRef} className="font-['Instrument_Serif',serif] text-[28px] md:text-[34px] leading-[1.25] text-white mb-10">
            "{t.quote}"
          </blockquote>
          <div ref={authorRef} className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-[rgba(255,255,255,0.2)]"
              />
              <div>
                <p className="font-['Inter',sans-serif] text-white text-[15px]">{t.name}</p>
                <p className="font-['Inter',sans-serif] text-[#8cc5a8] text-[13px]">{t.role}</p>
              </div>
            </div>
            <span className="font-['Inter',sans-serif] text-[12px] tracking-[0.08em] text-[#619db0] uppercase border border-[#619db0] rounded-full px-4 py-1.5">
              {t.retreat}
            </span>
          </div>
        </div>

        <div className="testimonial-nav" style={{ opacity: 0 }}>
          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-500 ${
                  i === active
                    ? "w-8 h-2.5 bg-[#619db0]"
                    : "w-2.5 h-2.5 bg-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.5)]"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Avatar buttons */}
          <div className="flex justify-center gap-3 mt-6">
            {testimonials.map((item, i) => (
              <button key={i} onClick={() => setActive(i)}>
                <img
                  src={item.avatar}
                  alt={item.name}
                  className={`w-10 h-10 rounded-full object-cover border-2 transition-all duration-500 ${
                    i === active ? "border-[#619db0] scale-110" : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
