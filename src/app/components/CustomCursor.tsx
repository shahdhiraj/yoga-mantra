import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Only run on desktop/fine pointer devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    // Fast setters
    const cursorSetX = gsap.quickSetter(cursor, "x", "px");
    const cursorSetY = gsap.quickSetter(cursor, "y", "px");
    const followerSetX = gsap.quickSetter(follower, "x", "px");
    const followerSetY = gsap.quickSetter(follower, "y", "px");

    // Track mouse
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Instant move for the center dot
      cursorSetX(mouseX);
      cursorSetY(mouseY);
    };

    window.addEventListener("mousemove", onMouseMove);

    // Smooth follow for the outer ring
    gsap.ticker.add(() => {
      const dt = 1.0 - Math.pow(1.0 - 0.2, gsap.ticker.deltaRatio()); 
      const currentX = gsap.getProperty(follower, "x") as number;
      const currentY = gsap.getProperty(follower, "y") as number;
      
      followerSetX(currentX + (mouseX - currentX) * dt);
      followerSetY(currentY + (mouseY - currentY) * dt);
    });

    // Magnetic interactions for buttons & links
    const interactables = document.querySelectorAll("a, button, input, [role='button']");
    
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3 });
        gsap.to(follower, { 
          scale: 1.5, 
          backgroundColor: "rgba(15, 78, 40, 0.1)",
          borderColor: "rgba(15, 78, 40, 0.4)",
          backdropFilter: "blur(2px)",
          duration: 0.3 
        });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
        gsap.to(follower, { 
          scale: 1, 
          backgroundColor: "transparent",
          borderColor: "rgba(15, 78, 40, 0.8)",
          backdropFilter: "none",
          duration: 0.3 
        });
      });
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  });

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#0f4e28] pointer-events-none z-[10000] hidden md:block"
        style={{ mixBlendMode: 'difference' }}
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#0f4e28]/80 pointer-events-none z-[9999] hidden md:block transition-all duration-75"
      />
    </>
  );
}
