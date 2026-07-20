import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { 
    title: "Pure Texture", 
    description: <><strong>Macro details of nuts and texture become visible.</strong> <b>Every ridge and contour tells a story of unparalleled craftsmanship.</b></>, 
    align: "left" 
  },
  { 
    title: "The Unveiling", 
    description: <><strong>Premium packaging unfolds slowly.</strong> <b>A masterpiece waiting to be discovered, revealing the elegance within.</b></>, 
    align: "right" 
  },
  { 
    title: "Shattered Perfection", 
    description: <><strong>Chocolate breaks into multiple pieces floating in space.</strong> <b>A mesmerizing dance of indulgence and artistry.</b></>, 
    align: "center" 
  },
  { 
    title: "Raw Ingredients", 
    description: <><strong>Almonds, walnuts, pistachios assemble.</strong> <b>Nature's finest ingredients, coming together in perfect harmony.</b></>, 
    align: "left" 
  },
  { 
    title: "Liquid Gold", 
    description: <><strong>Molten chocolate flows with glossy reflections.</strong> <b>A rich, velvety cascade of pure temptation.</b></>, 
    align: "right" 
  },
  { 
    title: "Symphony of Flavors", 
    description: <><strong>Dark Chocolate. Milk Chocolate. White Chocolate.</strong> <b>A magnificent and harmonious blend of cocoa perfection.</b></>, 
    align: "center" 
  },
  { 
    title: "The Collection", 
    description: <><strong>Chocolate pieces arrange into a premium box.</strong> <b>Elegance and exquisite taste, curated just for you.</b></>, 
    align: "left" 
  },
  { 
    title: "The Orbit", 
    description: <><strong>Cinematic lighting intensifies.</strong> <b>The shadows deepen, revealing the true essence and allure of luxury.</b></>, 
    align: "right" 
  },
  { 
    title: "Crafted To Perfection", 
    description: <><strong>Experience the ultimate luxury collection.</strong> <b>Indulge your senses and elevate your moments today.</b></>, 
    cta: "Pre-order Now", 
    align: "center" 
  }
];

export default function StoryOverlay() {
  const overlayRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.scene-panel');
      
      panels.forEach((panel, index) => {
        const content = panel.querySelector('.content');
        // If there's no actual text, skip animation
        if (!content || content.textContent.trim() === "") return;
        
        const elements = panel.querySelectorAll('.content > *');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top 75%", // slightly earlier
            end: "bottom 25%",
            toggleActions: "play reverse play reverse",
          }
        });

        // Animate the card itself
        tl.fromTo(content,
          { autoAlpha: 0, y: 40, scale: 0.98 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
        );

        // Animate the children inside the card
        tl.fromTo(elements, 
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out"
          },
          "-=0.5"
        );
      });

      // Scroll progress bar indicator
      gsap.to('.scroll-progress', {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: overlayRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="video-overlay" />
      <div className="scroll-indicator">
        <div className="scroll-progress" />
      </div>
      <div className="story-overlay" ref={overlayRef}>
        {scenes.map((scene, i) => (
          <section key={i} className={`scene-panel align-${scene.align}`}>
            {(scene.title || scene.description) && (
              <div className="content glass-card">
                {scene.title && <div className="scene-number">Scene 0{i + 1}</div>}
                {scene.title && <h2>{scene.title}</h2>}
                {scene.description && <p>{scene.description}</p>}
                {scene.cta && <button className="cta-button">{scene.cta}</button>}
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
