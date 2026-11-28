'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { AnimationItem } from 'lottie-web';
import animationData from './take-a-photo.json';
import { motion, AnimatePresence } from 'motion/react';

interface TakeAPhotoAnimationProps {
  className?: string;
  tag?: string;
  bubbleText?: string;
  onReady?: () => void;
}

export function TakeAPhotoAnimation({
  className,
  onReady
}: TakeAPhotoAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  // Trigger brief camera shutter flash once on load
  useEffect(() => {
    if (!isLoaded) return;
    const timer = setTimeout(() => {
      setIsFlashing(true);
      setTimeout(() => setIsFlashing(false), 300);
    }, 600);
    return () => clearTimeout(timer);
  }, [isLoaded]);

  // Pause Lottie SVG renderer when scrolled out of viewport to eliminate CPU/battery waste
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isLoaded) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!animRef.current) return;
        if (entry.isIntersecting) {
          animRef.current.play();
        } else {
          animRef.current.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [isLoaded]);

  useEffect(() => {
    let isMounted = true;

    async function loadLottie() {
      if (!containerRef.current) return;
      try {
        const lottieModule = await import('lottie-web');
        const lottie = lottieModule.default || lottieModule;

        if (!isMounted || !containerRef.current) return;

        if (animRef.current) {
          animRef.current.destroy();
        }

        const anim = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData
        });

        animRef.current = anim;

        anim.addEventListener('DOMLoaded', () => {
          if (isMounted) {
            setIsLoaded(true);
            onReady?.();
          }
        });

        if (isMounted) {
          setIsLoaded(true);
          onReady?.();
        }
      } catch (err) {
        console.error('Failed to load Lottie animation:', err);
      }
    }

    loadLottie();

    return () => {
      isMounted = false;
      if (animRef.current) {
        animRef.current.destroy();
        animRef.current = null;
      }
    };
  }, [onReady]);

  return (
    <div className={`relative flex items-center justify-center select-none ${className || ''}`}>
      {/* Camera shutter flash effect */}
      <AnimatePresence>
        {isFlashing && (
          <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className='absolute inset-0 bg-white/40 dark:bg-primary/20 rounded-full blur-2xl pointer-events-none z-20'
          />
        )}
      </AnimatePresence>

      {/* Lottie SVG Container (clean transparent background, no drop-shadow) */}
      <div
        ref={containerRef}
        className='w-full h-full flex items-center justify-center transition-opacity duration-500 [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full'
        style={{ opacity: isLoaded ? 1 : 0 }}
      />
    </div>
  );
}
