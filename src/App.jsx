import React, { useEffect, useState } from 'react';
import SceneCanvas from './components/3D/SceneCanvas';
import StoryOverlay from './components/Sections/StoryOverlay';
import PostSections from './components/Sections/PostSections';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Particles from './components/Particles';
import AudioPlayer from './components/AudioPlayer';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) return; // Wait until loading finishes

    // Initialize Lenis for buttery smooth scrolling
    const lenis = new Lenis({
      duration: 1.5, // slightly longer duration for luxurious feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple-like easing
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    // Synchronize Lenis scroll updates with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Run Lenis's requestAnimationFrame within GSAP's ticker for perfect sync
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable GSAP lag smoothing to prevent jitter when combining with Lenis
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      <CustomCursor />
      <Particles count={40} />
      <AudioPlayer />
      
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <div id="main-scroll-container">
        <div className="hero-wrapper">
          <SceneCanvas />
          <StoryOverlay />
        </div>
        <PostSections />
      </div>
    </>
  );
}

export default App;

