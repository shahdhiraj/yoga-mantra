import { useState, useRef, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Weekend Escape",
    duration: "2 nights / 3 days",
    price: { monthly: 490, yearly: 420 },
    highlight: false,
    description: "A gentle introduction to the Yoga Mantra experience — perfect for first-timers.",
    features: [
      "6 group yoga sessions",
      "2 guided meditation sits",
      "All plant-based meals included",
      "Private room with mountain view",
      "Welcome Ayurvedic consultation",
      "Access to cold-plunge & sauna",
    ],
  },
  {
    name: "Deep Reset",
    duration: "6 nights / 7 days",
    price: { monthly: 1490, yearly: 1290 },
    highlight: true,
    description: "Our most popular retreat. Enough time to unwind, go deep, and integrate.",
    features: [
      "All Weekend Escape inclusions",
      "Daily 1-on-1 teacher session",
      "Personalised yoga programme",
      "Breathwork & ice bath protocol",
      "3 Ayurvedic body treatments",
      "Post-retreat integration call",
      "Lifetime alumni community access",
    ],
  },
  {
    name: "Immersion",
    duration: "13 nights / 14 days",
    price: { monthly: 2890, yearly: 2490 },
    highlight: false,
    description: "For those ready to make a lasting shift in how they live and move.",
    features: [
      "All Deep Reset inclusions",
      "200-hr YTT credit hours",
      "Private Mysore instruction",
      "Nutritional coaching sessions",
      "Silent day experience",
      "Unlimited spa treatments",
      "Airport transfers included",
    ],
  },
];

/* ── Animated Counter Component ── */
function AnimatedPrice({ value, prefix = "$" }: { value: number; prefix?: string }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef({ val: 0 });
  const hasAnimated = useRef(false);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: spanRef.current,
      start: "top 85%",
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        gsap.to(counterRef.current, {
          val: value,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            if (spanRef.current) {
              spanRef.current.textContent = `${prefix}${Math.round(counterRef.current.val)}`;
            }
          },
        });
      },
    });
  });

  // Reset counter when value changes (toggle)
  useEffect(() => {
    counterRef.current.val = 0;
    hasAnimated.current = false;
    if (spanRef.current) spanRef.current.textContent = `${prefix}0`;
    // Re-trigger if already visible
    setTimeout(() => {
      const rect = spanRef.current?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight * 0.85) {
        hasAnimated.current = true;
        gsap.to(counterRef.current, {
          val: value,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            if (spanRef.current) {
              spanRef.current.textContent = `${prefix}${Math.round(counterRef.current.val)}`;
            }
          },
        });
      }
    }, 50);
  }, [value, prefix]);

  return <span ref={spanRef}>{prefix}0</span>;
}

export function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Section heading
    gsap.fromTo(".pricing-label",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".pricing-label", start: "top 88%" },
      }
    );

    // Word-by-word heading
    gsap.fromTo(".pricing-heading-word",
      { opacity: 0, y: 25, filter: "blur(8px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: ".pricing-heading", start: "top 85%" },
      }
    );

    gsap.fromTo(".pricing-subtitle",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".pricing-subtitle", start: "top 88%" },
      }
    );

    gsap.fromTo(".pricing-toggle",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".pricing-toggle", start: "top 90%" },
      }
    );

    // Cards stagger
    const cards = gsap.utils.toArray<HTMLElement>(".pricing-card");
    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60, filter: "blur(4px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
          delay: i * 0.2,
        }
      );
    });


    // Popular card glow pulse
    gsap.to(".pricing-popular-glow", {
      opacity: 0.6,
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    // Footer text
    gsap.fromTo(".pricing-footer",
      { opacity: 0 },
      {
        opacity: 1, duration: 0.8,
        scrollTrigger: { trigger: ".pricing-footer", start: "top 92%" },
      }
    );
  }, { scope: sectionRef });

  // Card hover
  const handleCardEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const isPopular = e.currentTarget.classList.contains('pricing-popular');
    const baseScale = isPopular ? (window.innerWidth >= 768 ? 1.05 : 1) : 1;
    gsap.to(e.currentTarget, { y: -8, scale: baseScale + 0.02, duration: 0.4, ease: "power2.out" });
  }, []);
  const handleCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const isPopular = e.currentTarget.classList.contains('pricing-popular');
    const baseScale = isPopular ? (window.innerWidth >= 768 ? 1.05 : 1) : 1;
    gsap.to(e.currentTarget, { y: isPopular ? -6 : 0, scale: baseScale, duration: 0.6, ease: "power3.out" });
  }, []);

  // CTA button hover
  const handleBtnEnter = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, { y: -2, duration: 0.3, ease: "power2.out" });
  }, []);
  const handleBtnLeave = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, { y: 0, duration: 0.4, ease: "power3.out" });
  }, []);

  const headingWords = "Choose your retreat.".split(" ");

  return (
    <section id="pricing" ref={sectionRef} className="bg-[#f7f4ef] py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="pricing-label inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4" style={{ opacity: 0 }}>
            Pricing
          </span>
          <h2 className="pricing-heading font-['Instrument_Serif',serif] text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] mb-4 flex flex-wrap justify-center gap-x-[14px]">
            {headingWords.map((word, i) => (
              <span key={i} className="overflow-hidden inline-block pb-1">
                <span className="pricing-heading-word inline-block" style={{ opacity: 0, transform: 'translateY(25px)', filter: 'blur(8px)' }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className="pricing-subtitle font-['Inter',sans-serif] text-[17px] text-[#5a6b5e] mb-8" style={{ opacity: 0 }}>
            All retreats include accommodation, meals, and unlimited class access.
          </p>

          {/* Toggle */}
          <div className="pricing-toggle inline-flex items-center gap-3 bg-white border border-[rgba(15,78,40,0.12)] rounded-full px-2 py-1.5" style={{ opacity: 0 }}>
            <button
              onClick={() => setYearly(false)}
              className={`font-['Inter',sans-serif] text-[14px] px-4 py-1.5 rounded-full transition-all duration-300 ${
                !yearly ? "bg-[#0f4e28] text-white shadow-md" : "text-[#5a6b5e] hover:text-[#0f4e28]"
              }`}
            >
              Per stay
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`font-['Inter',sans-serif] text-[14px] px-4 py-1.5 rounded-full transition-all duration-300 ${
                yearly ? "bg-[#0f4e28] text-white shadow-md" : "text-[#5a6b5e] hover:text-[#0f4e28]"
              }`}
            >
              Members (save ~15%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
              className={`pricing-card rounded-[32px] flex flex-col transition-shadow duration-500 will-change-transform relative ${
                plan.highlight
                  ? "pricing-popular bg-gradient-to-b from-[#135a2e] to-[#0a351a] border border-white/10 text-white shadow-[0_24px_48px_-12px_rgba(15,78,40,0.5)] md:scale-105 z-10"
                  : "bg-white border border-[rgba(15,78,40,0.08)] text-[#1a2e1f] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)]"
              }`}
              style={{ opacity: 0 }}
            >
              {/* Dynamic ambient glow behind popular card */}
              {plan.highlight && (
                <div
                  className="pricing-popular-glow absolute -inset-[1px] rounded-[32px] pointer-events-none z-0"
                  style={{
                    opacity: 0.4,
                    background: 'linear-gradient(135deg, rgba(97,157,176,0.5), rgba(140,197,168,0.2))',
                    filter: 'blur(20px)',
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Floating Premium Badge */}
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-[#619db0] to-[#8cc5a8] text-white font-['Inter',sans-serif] text-[11px] font-bold tracking-[0.15em] uppercase px-5 py-1.5 rounded-full shadow-[0_8px_16px_rgba(97,157,176,0.3)] border border-white/20 backdrop-blur-md">
                    Most Popular
                  </div>
                </div>
              )}
              <div className="relative z-10 p-8 flex flex-col flex-1">
                <p className={`font-['Inter',sans-serif] text-[13px] tracking-[0.08em] uppercase mb-1 ${plan.highlight ? "text-[#8cc5a8]" : "text-[#619db0]"}`}>
                  {plan.duration}
                </p>
                <h3 className={`font-['Instrument_Serif',serif] text-[28px] mb-2 ${plan.highlight ? "text-white" : "text-[#0f4e28]"}`}>
                  {plan.name}
                </h3>
                <p className={`font-['Inter',sans-serif] text-[14px] leading-[1.6] mb-6 ${plan.highlight ? "text-[#aad5bc]" : "text-[#5a6b5e]"}`}>
                  {plan.description}
                </p>

                <div className="flex items-end gap-1 mb-8">
                  <span className={`font-['Instrument_Serif',serif] text-[52px] leading-none ${plan.highlight ? "text-white" : "text-[#0f4e28]"}`}>
                    <AnimatedPrice value={yearly ? plan.price.yearly : plan.price.monthly} />
                  </span>
                  <span className={`font-['Inter',sans-serif] text-[14px] mb-2 ${plan.highlight ? "text-[#8cc5a8]" : "text-[#5a6b5e]"}`}>
                    / person
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className={`mt-0.5 text-[16px] flex-shrink-0 ${plan.highlight ? "text-[#8cc5a8]" : "text-[#619db0]"}`}>✓</span>
                      <span className={`font-['Inter',sans-serif] text-[14px] leading-[1.5] ${plan.highlight ? "text-[#d5eede]" : "text-[#3a5240]"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onMouseEnter={handleBtnEnter}
                  onMouseLeave={handleBtnLeave}
                  className={`w-full py-3.5 rounded-[15px] font-['Inter',sans-serif] text-[16px] tracking-[-0.64px] transition-all duration-300 will-change-transform shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.25)] hover:scale-[1.03] ${
                    plan.highlight
                      ? "bg-white text-[#0f4e28] hover:opacity-90 shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.05)]"
                      : "bg-[#0f4e28] text-white hover:opacity-90"
                  }`}
                >
                  Reserve your place
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="pricing-footer text-center font-['Inter',sans-serif] text-[13px] text-[#5a6b5e] mt-8" style={{ opacity: 0 }}>
          All prices in USD. Payment plans available. Full refund up to 30 days before arrival.
        </p>
      </div>
    </section>
  );
}
