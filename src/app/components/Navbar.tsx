import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link, useLocation } from "react-router";
import { Menu } from "lucide-react";
import svgPaths from "./HeroSectionIcons";
import { Logo } from "./Logo";

gsap.registerPlugin(ScrollTrigger);

/* ───── SVG Icons ───── */
function HamburgerIcon() {
  return (
    <svg width="28" height="22" viewBox="0 0 30.889 28" fill="none">
      <path d={svgPaths.p2f65a200} stroke="#0F4E28" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d={svgPaths.p3674e900} stroke="#0F4E28" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

/* ───── Navbar ───── */
export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linksContainerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  
  // Mobile menu animation refs
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const navItems = [
    { name: 'Home', type: 'link', path: '/' },
    { name: 'About Us', type: 'link', path: '/about' },
    { name: 'Classes', type: 'link', path: '/course' },
    { name: 'Health', type: 'anchor', path: '#health' },
    { name: 'Testimonials', type: 'anchor', path: '#testimonials' },
    { name: 'Pricing', type: 'anchor', path: '#pricing' },
  ];

  // Helper to determine if an item is currently active
  const isActive = (item: typeof navItems[0]) => {
    if (item.type === 'link') {
      return location.pathname === item.path && !location.hash;
    }
    return location.hash === item.path;
  };

  // Move indicator to a specific element
  const moveIndicator = (el: HTMLElement | null, animate = true) => {
    if (!el || !indicatorRef.current || !linksContainerRef.current) return;
    
    const containerRect = linksContainerRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    
    const left = elRect.left - containerRect.left;
    const width = elRect.width;
      
    if (animate) {
      gsap.to(indicatorRef.current, {
        x: left,
        width: width,
        duration: 0.4,
        ease: "power3.out",
        opacity: 1
      });
    } else {
      gsap.set(indicatorRef.current, {
        x: left,
        width: width,
        opacity: 1
      });
    }
  };

  // Revert indicator back to the active item
  const revertIndicator = () => {
    if (!linksContainerRef.current) return;
    const activeEl = linksContainerRef.current.querySelector('[data-active="true"]') as HTMLElement;
    if (activeEl) {
      moveIndicator(activeEl, true);
    } else {
      gsap.to(indicatorRef.current, { opacity: 0, duration: 0.3 });
    }
  };

  useGSAP(() => {
    gsap.fromTo(navRef.current,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.2, ease: "power3.out" }
    );

    ScrollTrigger.create({
      start: "top -80",
      onEnter: () => {
        gsap.to(pillRef.current, { 
          backgroundColor: "rgba(255, 255, 255, 0.85)", 
          boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
          border: "1px solid rgba(255,255,255,0.5)",
          duration: 0.4 
        });
      },
      onLeaveBack: () => {
        gsap.to(pillRef.current, { 
          backgroundColor: "rgba(255, 255, 255, 0.4)", 
          boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
          border: "1px solid rgba(255,255,255,0.3)",
          duration: 0.4 
        });
      }
    });
  }, { scope: navRef });

  useEffect(() => {
    setTimeout(() => revertIndicator(), 50);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      gsap.fromTo(menuLinksRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[990] flex justify-center pt-6 px-4 opacity-0 pointer-events-none">
        <div 
          ref={pillRef}
          className="pointer-events-auto flex items-center justify-between w-full max-w-5xl bg-white/40 backdrop-blur-md border border-white/30 rounded-full px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all"
        >
          {/* Logo */}
          <Link to="/" className="pointer-events-auto flex-shrink-0 flex items-center pl-2 md:pl-4 hover:opacity-80 transition-opacity">
            <Logo />
          </Link>
          
          {/* Desktop Links */}
          <div 
            ref={linksContainerRef} 
            className="hidden md:flex items-center relative px-4"
            onMouseLeave={revertIndicator}
          >
            <div 
              ref={indicatorRef}
              className="absolute h-8 bg-white/60 backdrop-blur-md shadow-sm border border-white/50 rounded-full pointer-events-none opacity-0"
              style={{ top: '50%', transform: 'translateY(-50%)', left: 0 }}
            />
            
            {navItems.map((item) => {
              const active = isActive(item);
              const classes = `relative z-10 px-4 py-2 font-['Inter',sans-serif] text-[15px] font-medium tracking-[-0.3px] whitespace-nowrap transition-colors duration-300 cursor-none ${
                active ? 'text-[#0f4e28]' : 'text-[#4a6b5e] hover:text-[#0f4e28]'
              }`;
              
              const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
                moveIndicator(e.currentTarget);
              };

              if (item.type === 'link') {
                return (
                  <Link 
                    key={item.name} 
                    to={item.path} 
                    data-active={active}
                    onMouseEnter={handleMouseEnter}
                    className={classes}
                  >
                    {item.name}
                  </Link>
                );
              }

              return (
                <a 
                  key={item.name} 
                  href={`/${item.path}`} 
                  data-active={active}
                  onMouseEnter={handleMouseEnter}
                  className={classes}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
          
          {/* Right Actions */}
          <div className="flex items-center gap-3 pr-1 md:pr-0 pointer-events-auto">
            <Link to="/book" className="bg-[#0f4e28] text-white font-['Inter',sans-serif] text-[14px] md:text-[16px] tracking-[-0.64px] rounded-full px-5 py-2.5 shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.25)] hover:opacity-90 transition-all duration-300 hover:scale-[1.03] whitespace-nowrap">
              Join Course
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(true)} 
              className="md:hidden flex-shrink-0 p-1.5 hover:bg-white/40 rounded-full transition-colors flex items-center justify-center text-[#0f4e28]"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </nav>

      <div 
        ref={menuOverlayRef}
        className={`fixed inset-0 z-[999] bg-[#0b3a1e]/95 backdrop-blur-2xl flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-6 right-6 text-white/70 hover:text-white p-3 text-3xl font-light transition-colors"
          aria-label="Close menu"
        >
          ✕
        </button>
        <div className="flex flex-col items-center gap-8 w-full px-6">
          <Link ref={el => menuLinksRef.current[0] = el} onClick={() => setIsMobileMenuOpen(false)} to="/" className="font-['Instrument_Serif',serif] text-white text-[48px] hover:text-[#8cc5a8] transition-colors text-center w-full">
            Home
          </Link>
          <Link ref={el => menuLinksRef.current[1] = el} onClick={() => setIsMobileMenuOpen(false)} to="/about" className="font-['Instrument_Serif',serif] text-white text-[48px] hover:text-[#8cc5a8] transition-colors text-center w-full">
            About Us
          </Link>
          <Link ref={el => menuLinksRef.current[2] = el} onClick={() => setIsMobileMenuOpen(false)} to="/course" className="font-['Instrument_Serif',serif] text-white text-[48px] hover:text-[#8cc5a8] transition-colors text-center w-full">
            Classes
          </Link>
          <a ref={el => menuLinksRef.current[3] = el} onClick={() => setIsMobileMenuOpen(false)} href="/#health" className="font-['Instrument_Serif',serif] text-white text-[48px] hover:text-[#8cc5a8] transition-colors text-center w-full">
            Health
          </a>
          <a ref={el => menuLinksRef.current[4] = el} onClick={() => setIsMobileMenuOpen(false)} href="/#testimonials" className="font-['Instrument_Serif',serif] text-white text-[48px] hover:text-[#8cc5a8] transition-colors text-center w-full">
            Testimonials
          </a>
          <a ref={el => menuLinksRef.current[5] = el} onClick={() => setIsMobileMenuOpen(false)} href="/#pricing" className="font-['Instrument_Serif',serif] text-white text-[48px] hover:text-[#8cc5a8] transition-colors text-center w-full">
            Pricing
          </a>
          
          <div className="w-16 h-[1px] bg-white/20 my-4" />
          
          <Link 
            ref={el => menuLinksRef.current[6] = el}
            to="/book" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-white text-[#0f4e28] font-['Inter',sans-serif] text-[18px] font-medium rounded-full px-8 py-3.5 hover:bg-[#eaf2ee] transition-all duration-300 w-full max-w-[280px] text-center"
          >
            Join Course
          </Link>
        </div>
      </div>
    </>
  );
}
