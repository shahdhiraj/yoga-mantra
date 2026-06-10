import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const exercises = [
  {
    name: "Downward Dog",
    sanskrit: "Adho Mukha Svanasana",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop",
    benefits: "Builds strength in the arms and shoulders, lengthens the hamstrings, and brings fresh blood flow to the brain.",
    cues: ["Spread fingers wide", "Press heels toward floor", "Lengthen the spine"]
  },
  {
    name: "Warrior II",
    sanskrit: "Virabhadrasana II",
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=1200&auto=format&fit=crop",
    benefits: "Opens the hips and chest, builds stamina, and cultivates focus and balance.",
    cues: ["Front knee over ankle", "Back foot parallel to mat", "Gaze softly over front fingers"]
  },
  {
    name: "Tree Pose",
    sanskrit: "Vrksasana",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop",
    benefits: "Improves balance and focus, strengthens the ankles and calves, and opens the hips.",
    cues: ["Root through standing foot", "Avoid pressing knee joint", "Find a steady focal point"]
  },
  {
    name: "Pigeon Pose",
    sanskrit: "Eka Pada Rajakapotasana",
    image: "https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?q=80&w=1200&auto=format&fit=crop",
    benefits: "Deeply opens the hip rotators and flexors, releasing stored physical and emotional tension.",
    cues: ["Keep front foot flexed", "Square hips to the front", "Breathe into the sensation"]
  },
  {
    name: "Corpse Pose",
    sanskrit: "Savasana",
    image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1200&auto=format&fit=crop",
    benefits: "Allows the nervous system to fully integrate the practice and restores deep physiological resting states.",
    cues: ["Let feet splay open", "Palms face up", "Release control of the breath"]
  }
];

export function YogaDemoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Title animations
    gsap.fromTo(".demo-title", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".demo-title", start: "top 80%" } }
    );

    // Horizontal Scroll
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const totalScrollWidth = container.scrollWidth - window.innerWidth + 80;

      gsap.to(container, {
        x: -totalScrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScrollWidth}`,
          invalidateOnRefresh: true,
        }
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-[#f0ece6] py-24 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-8 mb-16">
        <h2 className="demo-title font-['Instrument_Serif',serif] text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28]">
          Practical Demonstrations
        </h2>
        <p className="demo-title font-['Inter',sans-serif] text-[18px] text-[#3a5240] mt-4 max-w-2xl">
          Get a glimpse of the foundational movements you will master during our retreats. Hover over each card for alignment cues.
        </p>
      </div>

      <div ref={scrollContainerRef} className="flex gap-8 px-8 md:w-max w-full overflow-x-auto md:overflow-visible pb-12 snap-x snap-mandatory">
        {exercises.map((exercise, idx) => (
          <div 
            key={idx} 
            className="group relative w-[85vw] sm:w-[500px] md:w-[600px] flex-shrink-0 aspect-[4/3] rounded-3xl overflow-hidden cursor-none shadow-xl snap-center"
          >
            <img 
              src={exercise.image} 
              alt={exercise.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#092c17]/90 via-[#092c17]/40 to-transparent transition-opacity duration-500" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="transform transition-transform duration-500 md:translate-y-16 group-hover:translate-y-0">
                <span className="inline-block text-[#8cc5a8] font-['Inter',sans-serif] text-xs font-semibold tracking-widest uppercase mb-2">
                  {exercise.sanskrit}
                </span>
                <h3 className="font-['Instrument_Serif',serif] text-4xl text-white mb-4">
                  {exercise.name}
                </h3>
                
                <div className="opacity-100 md:opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
                  <p className="font-['Inter',sans-serif] text-white/90 text-sm leading-relaxed mb-6">
                    {exercise.benefits}
                  </p>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">Key Cues</h4>
                    <ul className="text-white/80 text-sm space-y-1.5">
                      {exercise.cues.map((cue, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-[#8cc5a8] rounded-full" />
                          {cue}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
