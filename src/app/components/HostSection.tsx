import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Instagram, Twitter, Linkedin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const hosts = [
  {
    name: "Elena Rostova",
    role: "Lead Yoga Instructor",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    bio: "With over 15 years of practice in Ashtanga and Vinyasa, Elena brings a deep, anatomically sound approach to every flow, helping you find strength in surrender.",
    socials: { ig: "#", tw: "#" }
  },
  {
    name: "Marcus Chen",
    role: "Meditation & Breathwork",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    bio: "A former monk trained in the Vipassana tradition, Marcus guides you through the inner landscape, teaching profound stillness and nervous system regulation.",
    socials: { ig: "#", in: "#" }
  },
  {
    name: "Amara Silva",
    role: "Ayurvedic Nutritionist",
    image: "https://images.unsplash.com/photo-1552697611-4fa5062400e9?auto=format&fit=crop&q=80&w=800",
    bio: "Amara believes food is medicine. She crafts our entire plant-based menu based on ancient Ayurvedic principles to heal your gut and balance your doshas.",
    socials: { ig: "#", tw: "#", in: "#" }
  }
];

export function HostSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });

    tl.fromTo(".host-header", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
    )
    .fromTo(".host-card",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
      "-=0.6"
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 px-6 sm:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="host-header inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4 opacity-0">
            Meet Your Guides
          </span>
          <h2 className="host-header font-['Instrument_Serif',serif] text-[42px] md:text-[56px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] opacity-0">
            The Faces Behind the Magic
          </h2>
          <p className="host-header font-['Inter',sans-serif] text-[17px] text-[#5a6b5e] max-w-2xl mx-auto mt-6 opacity-0">
            Our retreat is guided by a collective of masters—each bringing decades of wisdom, compassion, and authentic practice to your transformative journey.
          </p>
        </div>

        {/* Host Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {hosts.map((host, index) => (
            <div key={index} className="host-card group relative opacity-0">
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-[32px] aspect-[4/5] mb-6 shadow-[0_8px_24px_rgba(15,78,40,0.08)]">
                <img 
                  src={host.image} 
                  alt={host.name} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f4e28]/80 via-[#0f4e28]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Social Icons (Reveal on hover) */}
                <div className="absolute bottom-0 left-0 w-full p-6 flex justify-center gap-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  {host.socials.ig && (
                    <a href={host.socials.ig} className="bg-white/20 hover:bg-white text-white hover:text-[#0f4e28] p-2.5 rounded-full backdrop-blur-sm transition-colors duration-300">
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {host.socials.tw && (
                    <a href={host.socials.tw} className="bg-white/20 hover:bg-white text-white hover:text-[#0f4e28] p-2.5 rounded-full backdrop-blur-sm transition-colors duration-300">
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {host.socials.in && (
                    <a href={host.socials.in} className="bg-white/20 hover:bg-white text-white hover:text-[#0f4e28] p-2.5 rounded-full backdrop-blur-sm transition-colors duration-300">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Text Content */}
              <div className="text-center px-4">
                <h3 className="font-['Instrument_Serif',serif] text-[28px] text-[#0f4e28] mb-1 transition-colors duration-300 group-hover:text-[#619db0]">
                  {host.name}
                </h3>
                <p className="font-['Inter',sans-serif] text-[13px] tracking-wider uppercase text-[#619db0] mb-4 font-medium">
                  {host.role}
                </p>
                <p className="font-['Inter',sans-serif] text-[15px] leading-[1.6] text-[#5a6b5e]">
                  {host.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
