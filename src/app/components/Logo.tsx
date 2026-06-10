import React from 'react';
import logoSrc from '../../assets/logo.png';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function Logo({ className = '', variant = 'dark' }: LogoProps) {
  // The uploaded logo is dark green. If we need a light variant (e.g. for the footer),
  // we can use a CSS filter to turn it pure white.
  const filterStyle = variant === 'light' ? { filter: 'brightness(0) invert(1)' } : {};
  
  return (
    <img 
      src={logoSrc} 
      alt="Yoga Mantra" 
      className={`h-10 md:h-12 w-auto object-contain ${className}`}
      style={filterStyle}
    />
  );
}
