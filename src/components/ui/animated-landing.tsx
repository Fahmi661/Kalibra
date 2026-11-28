'use client';

import * as React from 'react';
import { motion, AnimatePresence, useReducedMotion, useInView, type Variants } from 'motion/react';
import { cn } from '@/lib/utils';

/* =========================================================================
   1. KINETIC TEXT / SILKY LETTER REVEAL ANIMATION
   Animasi kemunculan huruf ultra-smooth dengan transisi optical blur halus
   dan kurva perlambatan quintic [0.16, 1, 0.3, 1] (Apple / Stripe style),
   tanpa getaran pegas kaku yang menyentak.
   ========================================================================= */

interface KineticTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}

export function KineticText({ text, className, wordClassName, delay = 0.05 }: KineticTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: delay
      }
    }
  };

  const wordVariants: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.016
      }
    }
  };

  const charVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 12
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.span
      className={cn('inline-flex flex-wrap justify-center gap-x-[0.28em] gap-y-[0.05em]', className)}
      initial='hidden'
      animate='visible'
      variants={containerVariants}
    >
      {words.map((word, wordIndex) => (
        <motion.span
          key={wordIndex}
          variants={wordVariants}
          className={cn('inline-flex whitespace-nowrap', wordClassName)}
        >
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={charIndex}
              variants={charVariants}
              className='inline-block will-change-[transform,opacity]'
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* =========================================================================
   2. DYNAMIC WORD ROTATOR (SILKY SMOOTH TICKER)
   Pergantian kata dengan transisi glide vertikal tajam tanpa blur tebal.
   Mode 'wait' mencegah overlap atau layout jumping.
   ========================================================================= */

interface WordRotatorProps {
  words: string[];
  className?: string;
  interval?: number;
}

export function WordRotator({ words, className, interval = 3000 }: WordRotatorProps) {
  const [index, setIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (words.length <= 1 || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval, shouldReduceMotion]);

  const currentWord = words[index] || words[0];

  return (
    <span className={cn('relative inline-flex items-center overflow-hidden align-baseline min-h-[1.25em] px-0.5', className)}>
      <AnimatePresence mode='wait' initial={false}>
        <motion.span
          key={currentWord}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1]
          }}
          className='inline-block text-primary font-bold tracking-tight whitespace-nowrap will-change-[transform,opacity]'
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* =========================================================================
   3. CLEAN PILL BADGE
   Pill badge minimalis dengan indikator titik primary sesuai identitas web
   ========================================================================= */

interface ShimmerBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function ShimmerBadge({ children, className }: ShimmerBadgeProps) {
  return (
    <div
      className={cn(
        'group relative inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/60 px-3.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur-xs transition-colors hover:border-border hover:bg-muted/90 hover:text-foreground',
        className
      )}
    >
      <span className='size-1.5 rounded-full bg-primary shrink-0' />
      <span className='flex items-center gap-1.5'>{children}</span>
    </div>
  );
}

/* =========================================================================
   4. ANIMATED STAT COUNTER (Scroll-Triggered)
   Penghitungan angka otomatis saat di-scroll dengan format lokal id-ID
   ========================================================================= */

interface StatCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function StatCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1600,
  className
}: StatCounterProps) {
  const [animatedValue, setAnimatedValue] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!inView || shouldReduceMotion) {
      return;
    }

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = easeProgress * target;
      setAnimatedValue(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setAnimatedValue(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [inView, target, duration, shouldReduceMotion]);

  const displayValue = shouldReduceMotion ? target : inView ? animatedValue : 0;

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('id-ID');

  return (
    <div ref={ref} className={cn('tabular-nums font-bold tracking-tight', className)}>
      {prefix}
      {formatted}
      {suffix}
    </div>
  );
}

/* =========================================================================
   5. SCROLL REVEAL WRAPPER
   Transisi muncul yang sangat halus (soft optical blur + quintic ease)
   ========================================================================= */

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = 18;
  const initial = {
    opacity: 0,
    x: direction === 'left' ? offset : direction === 'right' ? -offset : 0,
    y: direction === 'up' ? offset : direction === 'down' ? -offset : 0
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn('will-change-[transform,opacity]', className)}
    >
      {children}
    </motion.div>
  );
}
