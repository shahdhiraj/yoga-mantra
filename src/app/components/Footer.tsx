import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Logo } from "./Logo";

gsap.registerPlugin(ScrollTrigger);

const links = {
  Explore: ["About Us", "Our Classes", "Retreat Schedule", "The Location", "Gallery"],
  Programs: ["Weekend Escape", "Deep Reset", "14-Day Immersion", "Corporate Retreats", "Teacher Training"],
  Support: ["FAQ", "Booking & Cancellations", "Accessibility", "Partnerships", "Press Kit"],
};

const socials = [
  { name: "Instagram", href: "#", icon: "IG" },
  { name: "YouTube", href: "#", icon: "YT" },
  { name: "Spotify", href: "#", icon: "SP" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // CTA strip
    gsap.fromTo(".footer-cta-heading",
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-cta", start: "top 90%" },
      }
    );

    gsap.fromTo(".footer-cta-btns",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-cta", start: "top 90%" },
      }
    );

    // Brand col
    gsap.fromTo(".footer-brand",
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-brand", start: "top 92%" },
      }
    );

    // Link columns stagger
    gsap.fromTo(".footer-link-col",
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-links-grid", start: "top 92%" },
      }
    );

    // Bottom bar
    gsap.fromTo(".footer-bottom",
      { opacity: 0 },
      {
        opacity: 1, duration: 0.8,
        scrollTrigger: { trigger: ".footer-bottom", start: "top 95%" },
      }
    );
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="bg-[#0b3a1e] text-white">
      {/* Top CTA strip */}
      <div className="footer-cta border-b border-[rgba(255,255,255,0.08)] px-8 py-14">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="footer-cta-heading" style={{ opacity: 0 }}>
            <h3 className="font-['Instrument_Serif',serif] text-[32px] md:text-[38px] leading-[1.1] text-white mb-1">
              Ready to begin?
            </h3>
            <p className="font-['Inter',sans-serif] text-[15px] text-[#8cc5a8]">
              Spots for the next cohort are filling. Reserve yours today.
            </p>
          </div>
          <div className="footer-cta-btns flex flex-col sm:flex-row gap-3 flex-shrink-0" style={{ opacity: 0 }}>
            <button onClick={() => window.location.href = '/book'} className="bg-white text-[#0f4e28] font-['Inter',sans-serif] text-[16px] tracking-[-0.64px] rounded-[15px] px-8 py-3.5 shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.05)] hover:opacity-90 transition-all duration-300 hover:scale-[1.03] whitespace-nowrap">
              View dates
            </button>
            <button onClick={() => window.location.href = '/book'} className="border border-[rgba(255,255,255,0.25)] text-white font-['Inter',sans-serif] text-[15px] px-6 py-3 rounded-xl hover:border-white hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:-translate-y-0.5">
              Talk to us
            </button>
          </div>
        </div>
      </div>

      {/* Main links */}
      <div className="px-8 py-16">
        <div className="footer-links-grid max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Brand col */}
          <div className="footer-brand md:col-span-2" style={{ opacity: 0 }}>
            <div className="mb-4">
              <Logo variant="light" />
            </div>
            <p className="font-['Inter',sans-serif] text-[14px] leading-[1.7] text-[#8cc5a8] mb-6 max-w-[260px]">
              A retreat centre in the highlands, dedicated to conscious movement, deep rest, and the art of slowing down.
            </p>
            <p className="font-['Inter',sans-serif] text-[13px] text-[#619db0] mb-1">📍 Elevation 1,840 m · Highland Valley</p>
            <p className="font-['Inter',sans-serif] text-[13px] text-[#619db0] mb-1">✉️ hello@yogamantra.com</p>
            <p className="font-['Inter',sans-serif] text-[13px] text-[#619db0]">📞 +1 (800) 948-2200</p>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] font-['Inter',sans-serif] text-[11px] text-[#8cc5a8] hover:border-[#619db0] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="footer-link-col" style={{ opacity: 0 }}>
              <p className="font-['Inter',sans-serif] text-[12px] tracking-[0.1em] uppercase text-[#619db0] mb-4">
                {group}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="font-['Inter',sans-serif] text-[14px] text-[#aac9b5] hover:text-white transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom border-t border-[rgba(255,255,255,0.07)] px-8 py-5" style={{ opacity: 0 }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-['Inter',sans-serif] text-[13px] text-[#5a7a62]">
            © 2026 Yoga Mantra Ltd. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((l) => (
              <a key={l} href="#" className="font-['Inter',sans-serif] text-[13px] text-[#5a7a62] hover:text-[#8cc5a8] transition-colors duration-300">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
