import React, { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 240;

const getFramePath = (index) => {
  // from 1 to 240. padding 3 zeros
  const num = (index + 1).toString().padStart(3, '0');
  return `/frames/ezgif-frame-${num}.jpg`;
};

export function BackgroundAnimation() {
  const canvasRef = useRef(null);
  const framesRef = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);

  // Preload frames
  useEffect(() => {
    let loaded = 0;
    const frames = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
      };
      frames.push(img);
    }
    
    framesRef.current = frames;
  }, []);

  // Animation Loop
  useEffect(() => {
    if (loadedCount < FRAME_COUNT * 0.2) return; // Start animating when at least 20% is loaded

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let frameIndex = 0;
    let animationFrameId;
    let lastDrawTime = performance.now();
    const targetFps = 30; 
    const frameInterval = 1000 / targetFps;

    // Handle Resize
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const render = (time) => {
      const deltaTime = time - lastDrawTime;
      
      if (deltaTime > frameInterval) {
        frameIndex = (frameIndex + 1) % loadedCount; // Loop through only what's loaded
        const img = framesRef.current[frameIndex];
        
        if (img && img.complete) {
          // Object cover logic
          const scaleX = canvas.width / img.width;
          const scaleY = canvas.height / img.height;
          const scale = Math.max(scaleX, scaleY);
          
          const drawWidth = img.width * scale;
          const drawHeight = img.height * scale;
          
          const dx = (canvas.width - drawWidth) / 2;
          const dy = (canvas.height - drawHeight) / 2;
          
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
        }
        
        lastDrawTime = time - (deltaTime % frameInterval);
      }
      
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [loadedCount]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-1] pointer-events-none opacity-90 transition-opacity duration-1000"
      style={{ opacity: loadedCount > 10 ? 0.8 : 0 }} // Smooth fade in
    />
  );
}
