import React from 'react';
import HeroSection from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ClassesSection } from '../components/ClassesSection';
import { ScheduleSection } from '../components/ScheduleSection';
import { HostSection } from '../components/HostSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { GallerySection } from '../components/GallerySection';
import { HealthCalculator } from '../components/HealthCalculator';
import { PricingSection } from '../components/PricingSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ClassesSection />
      <ScheduleSection />
      <HostSection />
      <GallerySection />
      <TestimonialsSection />
      <HealthCalculator />
      <PricingSection />
    </>
  );
}
