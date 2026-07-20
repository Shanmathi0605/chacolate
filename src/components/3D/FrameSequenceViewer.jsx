import React, { useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';

export default function FrameSequenceViewer({ scrollData }) {
  const { viewport } = useThree();
  const videoRef = useRef(null);
  const [videoTexture, setVideoTexture] = useState(null);

  useEffect(() => {
    const video = document.createElement('video');
    video.src = '/video/optimized_scrub.mp4';
    video.crossOrigin = 'Anonymous';
    video.loop = false;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.style.display = 'none';
    
    // Add to DOM so browsers decode the video
    document.body.appendChild(video);

    // THREE.VideoTexture automatically handles GPU uploads
    const tex = new THREE.VideoTexture(video);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    
    videoRef.current = video;
    setVideoTexture(tex);

    video.addEventListener('loadeddata', () => {
      // Force seek to the very beginning to ensure the first frame is drawn
      video.currentTime = 0.001;
    });

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (video.parentNode) {
        video.parentNode.removeChild(video);
      }
    };
  }, []);

  useFrame(() => {
    if (!scrollData.current || !videoRef.current || !videoTexture) return;

    const video = videoRef.current;
    if (isNaN(video.duration) || video.duration === 0) return;

    const progress = Math.max(0, Math.min(1, scrollData.current.frame / 239));
    const targetTime = progress * video.duration;

    if (Math.abs(video.currentTime - targetTime) > 0.01) {
      video.currentTime = targetTime;
    }
  });

  if (!videoTexture) return null;

  // Handle object-fit: cover behavior for 16:9 video
  const videoAspect = 16 / 9;
  const viewportAspect = viewport.width / viewport.height;
  
  let scaleX = viewport.width;
  let scaleY = viewport.height;
  
  if (viewportAspect > videoAspect) {
    scaleY = viewport.width / videoAspect;
  } else {
    scaleX = viewport.height * videoAspect;
  }

  return (
    <mesh scale={[scaleX, scaleY, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={videoTexture} depthTest={false} />
    </mesh>
  );
}
