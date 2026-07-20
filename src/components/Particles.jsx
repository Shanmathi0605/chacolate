import React, { useEffect } from 'react';
import './Particles.css';

export default function Particles({ count = 30 }) {
  useEffect(() => {
    const container = document.getElementById('particles-container');
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Randomize position, size, and animation duration
      const size = Math.random() * 3 + 1; // 1px to 4px
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.top = `${Math.random() * 100}vh`;
      particle.style.animationDuration = `${Math.random() * 10 + 10}s`; // 10s to 20s
      particle.style.animationDelay = `${Math.random() * 5}s`;
      
      container.appendChild(particle);
    }
    
    return () => {
      container.innerHTML = '';
    };
  }, [count]);

  return <div id="particles-container"></div>;
}
