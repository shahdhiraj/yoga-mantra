import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  {
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=600&fit=crop&auto=format",
    alt: "Morning yoga on the mountain platform",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop&auto=format",
    alt: "Ayurvedic herbal tea ceremony",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop&auto=format",
    alt: "Sunset yin yoga session",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=400&h=300&fit=crop&auto=format",
    alt: "Breathwork circle in the open pavilion",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=400&h=600&fit=crop&auto=format",
    alt: "Forest bathing walk",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=300&fit=crop&auto=format",
    alt: "Restorative session with bolsters",
    span: "",
  },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Section heading
    gsap.fromTo(".gallery-label",
      { opacity: 0, y: 15 },
      {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".gallery-label", start: "top 88%" },
      }
    );

    // Heading word reveal
    gsap.fromTo(".gallery-heading-word",
      { opacity: 0, y: 25, filter: "blur(8px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1, stagger: 0.12, ease: "power4.out",
        scrollTrigger: { trigger: ".gallery-heading", start: "top 85%" },
      }
    );

    // Gallery items reveal one at a time with visual rhythm
    const items = gsap.utils.toArray<HTMLElement>(".gallery-item");
    items.forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, scale: 0.92, filter: "blur(6px)" },
        {
          opacity: 1, scale: 1, filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
          },
          delay: i * 0.12,
        }
      );
    });

    // Parallax on the hero/large image
    const largeImg = document.querySelector('.gallery-hero-img') as HTMLElement;
    if (largeImg) {
      gsap.to(largeImg, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: largeImg,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }
  }, { scope: sectionRef });

  const headingWords = "A glimpse inside.".split(" ");

  return (
    <section id="gallery" ref={sectionRef} className="bg-white py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="gallery-label inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4" style={{ opacity: 0 }}>
            Life at Yoga Mantra
          </span>
          <h2 className="gallery-heading font-['Instrument_Serif',serif] text-[52px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] flex flex-wrap justify-center gap-x-[14px]">
            {headingWords.map((word, i) => (
              <span key={i} className="overflow-hidden inline-block pb-1">
                <span className="gallery-heading-word inline-block" style={{ opacity: 0, transform: 'translateY(25px)', filter: 'blur(8px)' }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[600px]">
          {photos.map((p, i) => (
            <div
              key={p.alt}
              className={`gallery-item ${p.span} overflow-hidden rounded-2xl bg-[#d4e8d8] group cursor-pointer`}
              style={{ opacity: 0 }}
            >
              <img
                src={p.src}
                alt={p.alt}
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${i === 0 ? 'gallery-hero-img' : ''}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
