'use client';

import * as React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { DotGrid } from '@/components/ui/DotGrid';
import { Icons } from '@/components/icons';

export interface StatProps {
  value: string;
  label: string;
  icon: React.ReactNode;
}

export interface ActionProps {
  text?: string;
  onClick?: () => void;
  href?: string;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
  className?: string;
  icon?: React.ReactNode;
  custom?: React.ReactNode;
  isTrigger?: boolean;
}

export interface HeroSectionProps {
  title: React.ReactNode;
  subtitle: string;
  badge?: React.ReactNode;
  actions: ActionProps[];
  stats?: StatProps[];
  images: string[];
  className?: string;
  children?: React.ReactNode;
  revealedContent?: React.ReactNode;
  onQuickSearch?: (query: string) => void;
  isRevealed?: boolean;
  onRevealChange?: (revealed: boolean) => void;
}

// Cinematic spring configuration adhering to Instruction 5
const cinematicSpring = {
  type: 'spring',
  mass: 1.2,
  stiffness: 60,
  damping: 15
} as const;

// Orchestrated First-Load Stagger Entrance Variants
const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12
    }
  },
  revealed: {
    opacity: 0,
    y: -40,
    transition: cinematicSpring
  }
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 26, filter: 'blur(3px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1]
    }
  },
  revealed: {
    opacity: 0,
    y: -20,
    transition: cinematicSpring
  }
};

export function HeroSection({
  title,
  subtitle,
  badge,
  actions,
  stats,
  images,
  className,
  children,
  revealedContent,
  onQuickSearch,
  isRevealed: controlledRevealed,
  onRevealChange
}: HeroSectionProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const baseColor = isDark ? '#52525b' : '#94a3b8';
  const activeColor = isDark ? '#4ade80' : '#16a34a';
  const shouldReduceMotion = useReducedMotion();

  // Instruction 1: State Management & Auto-Revert Timer (8 Detik)
  const [internalRevealed, setInternalRevealed] = React.useState(false);
  const isRevealed = controlledRevealed !== undefined ? controlledRevealed : internalRevealed;

  const setIsRevealed = React.useCallback(
    (val: boolean) => {
      setInternalRevealed(val);
      onRevealChange?.(val);
    },
    [onRevealChange]
  );

  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (isRevealed) {
      timer = setTimeout(() => {
        setIsRevealed(false);
      }, 8000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isRevealed, setIsRevealed]);

  const [quickQuery, setQuickQuery] = React.useState('');

  const handleSearchSubmit = () => {
    if (!quickQuery.trim()) return;
    if (onQuickSearch) {
      onQuickSearch(quickQuery.trim());
    } else {
      const el = document.getElementById('lacak-tiket');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsRevealed(false);
  };

  return (
    <section className={cn('relative w-full overflow-hidden bg-background py-10 sm:py-16 lg:py-20', className)}>
      {/* Interactive WebGL DotGrid Background (20% Opacity) */}
      <div className='pointer-events-none absolute inset-0 z-0 overflow-hidden'>
        <DotGrid
          opacity={0.2}
          dotSize={3.5}
          gap={24}
          baseColor={baseColor}
          activeColor={activeColor}
          proximity={130}
          strength={1.1}
          bounce={0.5}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={300}
          shockStrength={4}
          swell={0.6}
          stretch={0.4}
          glow={0.25}
          fade={0.3}
          mouseInteraction={true}
          clickShock={true}
        />
      </div>

      {/* Subtle Ambient Radial Lighting Bloom */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className='pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full bg-primary/10 blur-[130px] z-0'
        aria-hidden='true'
      />

      <div className='container relative z-10 mx-auto max-w-6xl px-4 sm:px-6'>
        {/* Instruction 4: Center Reveal Content (Hidden in initial state, emerges smoothly on split) */}
        <motion.div
          initial={false}
          animate={{
            scale: isRevealed ? 1.0 : 0.9,
            y: isRevealed ? 0 : 25,
            opacity: isRevealed ? 1 : 0,
            pointerEvents: isRevealed ? 'auto' : 'none'
          }}
          transition={cinematicSpring}
          className='absolute inset-0 z-30 flex items-center justify-center p-4'
        >
          {revealedContent || (
            <div className='relative max-w-xl w-full rounded-3xl border border-primary/40 bg-card/95 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl text-center space-y-5 overflow-hidden'>
              {/* 8-Second Auto-Revert Progress Bar */}
              <div className='absolute top-0 inset-x-0 h-1 bg-muted/60 overflow-hidden'>
                <motion.div
                  key={isRevealed ? 'revealed' : 'idle'}
                  className='h-full bg-primary'
                  initial={{ width: '100%' }}
                  animate={{ width: isRevealed ? '0%' : '100%' }}
                  transition={{ duration: 8, ease: 'linear' }}
                />
              </div>

              {/* Status Header Badge */}
              <div className='flex items-center justify-between gap-2 pt-1'>
                <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary uppercase tracking-wider'>
                  <span className='size-2 rounded-full bg-primary animate-pulse' />
                  SISTEM RESPON INSTAN BPU UNJ
                </span>
                <span className='inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground bg-muted/70 px-2.5 py-0.5 rounded-full'>
                  <Icons.clock className='size-3 text-primary' />
                  <span>8s auto-revert</span>
                </span>
              </div>

              {/* Headline & Description */}
              <div className='space-y-1.5'>
                <h3 className='text-xl sm:text-2xl font-extrabold tracking-tight text-foreground'>
                  Akses Cepat Pemeliharaan Fasilitas
                </h3>
                <p className='text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed'>
                  Layanan darurat terhubung langsung ke 42+ teknisi lapangan. Masukkan nomor tiket atau ajukan laporan penanganan segera.
                </p>
              </div>

              {/* Quick Search & Ticket Action (MiroFish Style) */}
              <div className='flex flex-col sm:flex-row items-center gap-2 max-w-md mx-auto w-full pt-1'>
                <div className='relative w-full'>
                  <Icons.search className='absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
                  <input
                    type='text'
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSearchSubmit();
                      }
                    }}
                    placeholder='Cari nomor tiket (contoh: LAP-2026-001)...'
                    className='w-full pl-10 pr-4 py-2.5 rounded-full bg-muted/60 border border-border/80 text-foreground text-xs sm:text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all'
                  />
                </div>
                <Button
                  type='button'
                  onClick={handleSearchSubmit}
                  className='rounded-full px-5 py-2.5 font-semibold text-xs sm:text-sm bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shrink-0 w-full sm:w-auto cursor-pointer'
                >
                  Cek Status
                </Button>
              </div>

              {/* Shortcuts & Revert Controls */}
              <div className='flex items-center justify-center gap-3 pt-2 text-xs'>
                <Link
                  href='/login'
                  className='inline-flex items-center gap-1 font-semibold text-primary hover:underline'
                >
                  <span>Buat Laporan Baru</span>
                  <Icons.chevronRight className='size-3.5' />
                </Link>
                <span className='text-muted-foreground/40'>•</span>
                <button
                  type='button'
                  onClick={() => setIsRevealed(false)}
                  className='text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium'
                >
                  Tutup Sekarang (Kembali)
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* HERO MAIN ROW */}
        <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8'>
          {/* Instruction 3: Left Column (Heading, Subtitle, Actions) Slides Up (-40px) & Fades Out */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            animate={isRevealed ? 'revealed' : 'visible'}
            variants={heroContainerVariants}
            style={{
              pointerEvents: isRevealed ? 'none' : 'auto'
            }}
            className='flex flex-col items-center text-center lg:items-start lg:text-left space-y-6'
          >
            {/* Optional Institutional Badge */}
            {badge && (
              <motion.div variants={heroItemVariants} className='self-center lg:self-start'>
                {badge}
              </motion.div>
            )}

            {/* Headline */}
            <motion.h1
              className='text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] leading-[1.12]'
              variants={heroItemVariants}
            >
              {title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className='max-w-xl text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed'
              variants={heroItemVariants}
            >
              {subtitle}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              className='flex flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4 w-full sm:w-auto pt-1'
              variants={heroItemVariants}
            >
              {actions.map((action, index) => {
                if (action.custom) {
                  return <React.Fragment key={index}>{action.custom}</React.Fragment>;
                }

                if (action.isTrigger) {
                  return (
                    <Button
                      key={index}
                      onClick={() => {
                        setIsRevealed(true);
                        action.onClick?.();
                      }}
                      variant={action.variant || 'outline'}
                      size='lg'
                      className={cn(
                        'rounded-full px-5 py-2.5 font-semibold transition-all active:scale-[0.98] cursor-pointer',
                        action.className
                      )}
                    >
                      {action.icon}
                      <span>{action.text}</span>
                    </Button>
                  );
                }

                if (action.href) {
                  return (
                    <Button
                      key={index}
                      render={<Link href={action.href} aria-label={action.text} />}
                      nativeButton={false}
                      aria-label={action.text}
                      variant={action.variant || 'default'}
                      className={cn(
                        'rounded-full font-semibold transition-all active:scale-[0.98]',
                        action.variant === 'default' &&
                          'bg-primary text-primary-foreground shadow-xs hover:shadow-md hover:shadow-primary/20',
                        action.className
                      )}
                    >
                      {action.icon}
                      <span>{action.text}</span>
                    </Button>
                  );
                }

                return (
                  <Button
                    key={index}
                    onClick={action.onClick}
                    variant={action.variant || 'default'}
                    size='lg'
                    className={cn(
                      'rounded-full px-6 py-2.5 font-semibold transition-all active:scale-[0.98] cursor-pointer',
                      action.variant === 'default' &&
                        'bg-primary text-primary-foreground shadow-xs hover:shadow-md hover:shadow-primary/20',
                      action.className
                    )}
                  >
                    {action.icon}
                    <span>{action.text}</span>
                  </Button>
                );
              })}
            </motion.div>

            {/* Injected Content (e.g. Inline Search Tracker Bar) */}
            {children && (
              <motion.div variants={heroItemVariants} className='w-full pt-1'>
                {children}
              </motion.div>
            )}

            {/* Key Service Stats Strip */}
            {stats && stats.length > 0 && (
              <motion.div
                className='grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 pt-4 w-full border-t border-border/60'
                variants={heroItemVariants}
              >
                {stats.map((stat, index) => (
                  <div key={index} className='flex items-center gap-3 text-left'>
                    <div className='flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 shadow-2xs'>
                      {stat.icon}
                    </div>
                    <div>
                      <p className='text-lg sm:text-xl font-bold text-foreground tracking-tight tabular-nums'>
                        {stat.value}
                      </p>
                      <p className='text-xs text-muted-foreground leading-tight'>{stat.label}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Instruction 2: Right Column Collage Parts to the Sides (Desktop Only) */}
          <div className='hidden lg:block relative h-[500px] w-full overflow-hidden'>
            {/* Kelompok Kiri Image Collage: Image 0 */}
            <motion.div
              className='absolute left-1/2 top-0 h-64 w-68 rounded-3xl'
              style={{ transformOrigin: 'bottom center' }}
              animate={{
                x: isRevealed ? '-100vw' : '-50%',
                opacity: isRevealed ? 0 : 1
              }}
              transition={cinematicSpring}
            >
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.88 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -7, 0]
                      }
                }
                transition={{
                  opacity: { duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
                  y: shouldReduceMotion
                    ? undefined
                    : { duration: 5.2, ease: 'easeInOut', repeat: Infinity, delay: 1.1 }
                }}
                className='size-full rounded-3xl bg-card p-2 shadow-xl border border-border/80 group overflow-hidden'
              >
                <div className='relative h-full w-full rounded-2xl overflow-hidden bg-muted/40'>
                  <Image
                    src={images[0] || '/fasilitas/foto-4.png'}
                    alt='Ruang Kuliah & HVAC UNJ'
                    fill
                    sizes='270px'
                    className='object-cover group-hover:scale-105 transition-transform duration-500'
                    priority
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Kelompok Kiri Image Collage: Image 2 */}
            <motion.div
              className='absolute bottom-0 left-4 h-48 w-52 rounded-3xl'
              style={{ transformOrigin: 'top right' }}
              animate={{
                x: isRevealed ? '-100vw' : 0,
                opacity: isRevealed ? 0 : 1
              }}
              transition={cinematicSpring}
            >
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30, x: -16, scale: 0.88 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1, y: 0, x: 0 }
                    : {
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        y: [0, 6, 0]
                      }
                }
                transition={{
                  opacity: { duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] },
                  x: { duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] },
                  y: shouldReduceMotion
                    ? undefined
                    : { duration: 6, ease: 'easeInOut', repeat: Infinity, delay: 1.25 }
                }}
                className='size-full rounded-3xl bg-card p-2 shadow-xl border border-border/80 group overflow-hidden'
              >
                <div className='relative h-full w-full rounded-2xl overflow-hidden bg-muted/40'>
                  <Image
                    src={images[2] || '/fasilitas/foto-2.png'}
                    alt='Perpustakaan Terpadu UNJ'
                    fill
                    sizes='210px'
                    className='object-cover group-hover:scale-105 transition-transform duration-500'
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Kelompok Kanan Image Collage: Image 1 */}
            <motion.div
              className='absolute right-4 top-1/3 h-56 w-60 rounded-3xl'
              style={{ transformOrigin: 'left center' }}
              animate={{
                x: isRevealed ? '100vw' : 0,
                opacity: isRevealed ? 0 : 1
              }}
              transition={cinematicSpring}
            >
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25, x: 20, scale: 0.88 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1, y: 0, x: 0 }
                    : {
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        y: [0, -5, 0]
                      }
                }
                transition={{
                  opacity: { duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] },
                  x: { duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] },
                  y: shouldReduceMotion
                    ? undefined
                    : { duration: 5.6, ease: 'easeInOut', repeat: Infinity, delay: 1.4 }
                }}
                className='size-full rounded-3xl bg-card p-2 shadow-xl border border-border/80 group overflow-hidden'
              >
                <div className='relative h-full w-full rounded-2xl overflow-hidden bg-muted/40'>
                  <Image
                    src={images[1] || '/fasilitas/foto-1.jpg'}
                    alt='Laboratorium & Praktikum UNJ'
                    fill
                    sizes='240px'
                    className='object-cover group-hover:scale-105 transition-transform duration-500'
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;