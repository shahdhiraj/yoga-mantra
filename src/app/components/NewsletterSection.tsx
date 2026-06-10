import { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  useGSAP(() => {
    // Label
    gsap.fromTo(".newsletter-label",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".newsletter-label", start: "top 88%" },
      }
    );

    // Word-by-word heading
    gsap.fromTo(".newsletter-heading-word",
      { opacity: 0, y: 25, filter: "blur(8px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: ".newsletter-heading", start: "top 85%" },
      }
    );

    // Body text
    gsap.fromTo(".newsletter-body",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".newsletter-body", start: "top 88%" },
      }
    );

    // Form
    gsap.fromTo(".newsletter-form",
      { opacity: 0, y: 20, filter: "blur(4px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".newsletter-form", start: "top 90%" },
      }
    );
  }, { scope: sectionRef });

  const headingWords = "Slow down in your inbox.".split(" ");

  return (
    <section id="newsletter" ref={sectionRef} className="bg-[#eaf2ee] py-20 px-8">
      <div className="max-w-2xl mx-auto text-center">
        <span className="newsletter-label inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4" style={{ opacity: 0 }}>
          Stay Connected
        </span>
        <h2 className="newsletter-heading font-['Instrument_Serif',serif] text-[44px] leading-[1.1] tracking-[-0.5px] text-[#0f4e28] mb-4 flex flex-wrap justify-center gap-x-[12px]">
          {headingWords.map((word, i) => (
            <span key={i} className="overflow-hidden inline-block pb-1">
              <span className="newsletter-heading-word inline-block" style={{ opacity: 0, transform: 'translateY(25px)', filter: 'blur(8px)' }}>
                {word}
              </span>
            </span>
          ))}
        </h2>
        <p className="newsletter-body font-['Inter',sans-serif] text-[16px] leading-[1.65] text-[#3a5240] mb-8" style={{ opacity: 0 }}>
          Monthly letters on conscious movement, Ayurvedic living, and upcoming retreat openings. No noise, no hustle — just depth.
        </p>

        {submitted ? (
          <div className="newsletter-form bg-white border border-[rgba(15,78,40,0.12)] rounded-2xl px-8 py-6">
            <div className="text-3xl mb-2">🌿</div>
            <p className="font-['Instrument_Serif',serif] text-[22px] text-[#0f4e28]">You're on the list.</p>
            <p className="font-['Inter',sans-serif] text-[14px] text-[#5a6b5e] mt-1">
              Expect your first letter within the week.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="newsletter-form flex flex-col sm:flex-row gap-3 max-w-md mx-auto" style={{ opacity: 0 }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-white border border-[rgba(15,78,40,0.15)] rounded-xl px-4 py-3 font-['Inter',sans-serif] text-[15px] text-[#1a2e1f] placeholder:text-[#aab8ae] focus:outline-none focus:border-[#0f4e28] focus:shadow-[0_0_0_3px_rgba(15,78,40,0.1)] transition-all duration-300"
            />
            <button
              type="submit"
              className="bg-[#0f4e28] text-white font-['Inter',sans-serif] text-[16px] tracking-[-0.64px] rounded-[15px] px-8 py-3.5 shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.25)] hover:opacity-90 transition-all duration-300 hover:scale-[1.03] whitespace-nowrap md:w-auto w-full"
            >
              Join the letter
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
