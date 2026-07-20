import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Prevent scrolling while loading just in case
    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline();

    // Initial text animations
    tl.fromTo('.loader-word', 
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.4, ease: "power3.out" }
    );

    // Progress counter
    let current = { val: 0 };
    gsap.to(current, {
      val: 100,
      duration: 2.8,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.floor(current.val));
      },
      onComplete: () => {
        // Exit Animation
        const exitTl = gsap.timeline({ 
          onComplete: () => {
            document.body.style.overflow = 'auto'; // Restore scroll
            onComplete();
          } 
        });

        // Split doors and scale down text
        exitTl.to('.loader-content', { opacity: 0, scale: 0.8, duration: 0.8, ease: "power3.inOut" })
              .to('.loader-door.left', { xPercent: -100, duration: 1.5, ease: "expo.inOut" }, "-=0.4")
              .to('.loader-door.right', { xPercent: 100, duration: 1.5, ease: "expo.inOut" }, "-=1.5");
      }
    });

  }, [onComplete]);

  return (
    <div className="loader-container">
      <div className="loader-door left"></div>
      <div className="loader-door right"></div>
      
      <div className="loader-content">
        <div className="loader-words">
          <span className="loader-word">PURE.</span>
          <span className="loader-word">RICH.</span>
          <span className="loader-word">INDULGENCE.</span>
        </div>
        
        <div className="loader-number">
          {progress}
          <span className="percent">%</span>
        </div>
      </div>
    </div>
  );
}
