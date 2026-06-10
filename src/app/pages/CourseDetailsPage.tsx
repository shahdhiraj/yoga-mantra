import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ClassesSection } from '../components/ClassesSection';
import { PricingSection } from '../components/PricingSection';
import { YogaDemoSection } from '../components/YogaDemoSection';

function CourseHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.course-hero-text', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative pt-40 pb-20 px-8 bg-gradient-to-b from-[#e3eeef] to-white flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl">
        <span className="course-hero-text inline-block font-['Inter',sans-serif] text-[#619db0] text-[14px] font-bold tracking-[0.2em] uppercase mb-4">
          Transformative Journey
        </span>
        <h1 className="course-hero-text font-['Instrument_Serif',serif] text-[72px] leading-[1] text-[#0f4e28] mb-6">
          Wellness Retreat Courses
        </h1>
        <p className="course-hero-text font-['Inter',sans-serif] text-[18px] text-[#3a5240] leading-relaxed mb-8 max-w-2xl mx-auto">
          Explore our carefully curated classes designed to align your mind, body, and spirit. From rigorous vinyasa to restorative breathwork, find the perfect path for your inner journey.
        </p>
      </div>
    </div>
  );
}

export default function CourseDetailsPage() {
  return (
    <div className="bg-white">
      <CourseHero />
      <div className="-mt-10">
        <ClassesSection />
      </div>
      <YogaDemoSection />
      <PricingSection />
    </div>
  );
}
