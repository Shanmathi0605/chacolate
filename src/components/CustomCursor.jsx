import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Track mouse movement
    const onMouseMove = (e) => {
      // Dot follows almost instantly
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.05,
        ease: "none"
      });
      // Ring follows smoothly
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out"
      });
    };

    // Add hover effect on interactive elements
    const handleHoverEnter = () => {
      gsap.to(ring, { scale: 1.5, backgroundColor: "rgba(212, 175, 55, 0.2)", borderColor: "transparent", duration: 0.3 });
      gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2 });
    };

    const handleHoverLeave = () => {
      gsap.to(ring, { scale: 1, backgroundColor: "transparent", borderColor: "rgba(212, 175, 55, 0.5)", duration: 0.3 });
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.2 });
    };

    document.addEventListener("mousemove", onMouseMove);

    // Attach listeners to all clickable elements
    const clickables = document.querySelectorAll('a, button, .stacked-card, input, .audio-player');
    clickables.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverEnter);
      el.addEventListener('mouseleave', handleHoverLeave);
    });

    // Cleanup
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      clickables.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverEnter);
        el.removeEventListener('mouseleave', handleHoverLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ringRef}></div>
      <div className="cursor-dot" ref={dotRef}></div>
    </>
  );
}
