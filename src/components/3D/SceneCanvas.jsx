import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import FrameSequenceViewer from './FrameSequenceViewer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SceneCanvas() {
  // Use a mutable ref instead of React state to prevent massive re-rendering lag
  const scrollData = useRef({ frame: 0 });
  
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: "#main-scroll-container",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.1, // 0.1 gives snappy but smooth scrubbing, 0.5 was too delayed
      onUpdate: (self) => {
        scrollData.current.frame = self.progress * 239;
      }
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div className="canvas-container">
      <Canvas orthographic camera={{ position: [0, 0, 5], zoom: 1 }}>
        <FrameSequenceViewer scrollData={scrollData} />
      </Canvas>
    </div>
  );
}
