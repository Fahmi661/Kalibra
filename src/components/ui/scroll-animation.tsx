'use client';

import * as React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type Variants
} from 'framer-motion';
import { cn } from '@/lib/utils';

/* =========================================================================
   1. GLOBAL SCROLL PROGRESS BAR (UI UX PRO MAX)
   Bilah progres visual ultra-halus di bagian teratas layar yang memantau
   kedalaman scroll pengguna dengan interpolasi spring tanpa lag.
   ========================================================================= */

export function ScrollProgressBar({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <motion.div
      style={{ scaleX }}
      className={cn(
        'fixed top-0 inset-x-0 h-[3px] z-[9999] origin-left bg-gradient-to-r from-primary via-emerald-400 to-[#AFF33E] shadow-[0_0_12px_rgba(175,243,62,0.6)] pointer-events-none',
        className
      )}
      aria-hidden='true'
    />
  );
}

/* =========================================================================
   2. SCROLL REVEAL (IN-VIEW ENTRY ANIMATION)
   Transisi kemunculan elemen saat di-scroll ke dalam viewport dengan
   kurva deselerasi quintic Apple/Stripe [0.16, 1, 0.3, 1] yang mewah.
   ========================================================================= */

export interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  duration?: number;
  scale?: number;
  className?: string;
  once?: boolean;
  amount?: number | 'some' | 'all';
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 28,
  duration = 0.65,
  scale = 1,
  className,
  once = true,
  amount = 0.2
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0 };
      case 'down':
        return { y: -distance, x: 0 };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  };

  const initialOffset = getInitialPosition();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: scale < 1 ? scale : 1,
        ...initialOffset
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0
      }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={cn('will-change-[transform,opacity]', className)}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================================
   3. SCROLL STAGGER (CASCADING GRID / LIST REVEAL)
   Mengatur masuknya kartu/elemen grid secara berurutan saat seluruh
   wadah masuk ke dalam viewport.
   ========================================================================= */

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: { stagger: number; delay: number }) => ({
    opacity: 1,
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay
    }
  })
};

const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export interface ScrollStaggerProps {
  children: React.ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
  once?: boolean;
}

export function ScrollStagger({
  children,
  stagger = 0.1,
  delay = 0.05,
  className,
  once = true
}: ScrollStaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      custom={{ stagger, delay }}
      initial='hidden'
      whileInView='visible'
      viewport={{ once, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollStaggerItem({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerItemVariants}
      className={cn('will-change-[transform,opacity]', className)}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================================
   4. SCROLL PARALLAX FLOATING ELEMENT
   Elemen visual latar belakang yang bergerak dengan kecepatan berbeda
   saat di-scroll untuk memberikan ilusi kedalaman 3D natural.
   ========================================================================= */

export interface ScrollParallaxProps {
  children: React.ReactNode;
  speed?: number; // e.g. -40 to 40
  className?: string;
}

export function ScrollParallax({ children, speed = 30, className }: ScrollParallaxProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn('relative', className)}>
      <motion.div style={{ y }} className='will-change-transform'>
        {children}
      </motion.div>
    </div>
  );
}

/* =========================================================================
   5. INTERACTIVE HOVER TILT CARD (MICRO-INTERACTION)
   Kartu dengan efek elevasi pegas halus saat diarahkan pointer mouse.
   ========================================================================= */

export function ScrollCard({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        transition: { duration: 0.25, ease: 'easeOut' }
      }}
      className={cn('transition-shadow', className)}
    >
      {children}
    </motion.div>
  );
}

