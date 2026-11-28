'use client';

import { gsap } from 'gsap';
import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { TechText } from '@/components/ui/tech-text';
import { APP_NAME } from '@/lib/brand';

interface CrowdCanvasProps {
  src?: string;
  rows?: number;
  cols?: number;
  className?: string;
}

interface Peep {
  image: HTMLImageElement;
  rect: number[];
  baseWidth: number;
  baseHeight: number;
  width: number;
  height: number;
  scale: number;
  x: number;
  y: number;
  anchorY: number;
  scaleX: number;
  alpha?: number;
  rotation?: number;
  walk: gsap.core.Timeline | null;
  setRect: (rect: number[]) => void;
  render: (ctx: CanvasRenderingContext2D) => void;
}

interface Stage {
  width: number;
  height: number;
}

interface PeepProps {
  startX: number;
  startY: number;
  endX: number;
  xDuration: number;
  bounceHeight: number;
}

const CrowdCanvas = ({
  src = '/peeps.png',
  rows = 15,
  cols = 7,
  className
}: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // UTILS
    const randomRange = (min: number, max: number) =>
      min + Math.random() * (max - min);
    const randomIndex = <T,>(array: T[]) => (randomRange(0, array.length) | 0);
    const removeFromArray = <T,>(array: T[], i: number): T => array.splice(i, 1)[0];
    const removeItemFromArray = <T,>(array: T[], item: T): T =>
      removeFromArray(array, array.indexOf(item));
    const removeRandomFromArray = <T,>(array: T[]): T =>
      removeFromArray(array, randomIndex(array));
    const getRandomFromArray = <T,>(array: T[]): T => array[randomIndex(array) | 0];

    const stage: Stage = {
      width: 0,
      height: 0
    };

    // TWEEN FACTORIES
    const resetPeep = ({ stage: currentStage, peep }: { stage: Stage; peep: Peep }): PeepProps => {
      const direction = Math.random() > 0.5 ? 1 : -1;

      // Proportional scale based on canvas height:
      // Mobile (height ~180px): scale ~0.55 -> character height ~135px, leaving ~45px headroom
      // Desktop (height ~240px): scale ~0.68 -> character height ~165px, leaving ~75px headroom
      const baseScale = Math.min(0.75, Math.max(0.48, currentStage.height / 330));
      const depth = Math.random(); // 0 = back layer, 1 = front layer
      const scale = baseScale * (0.85 + depth * 0.3);

      peep.scale = scale;
      peep.width = peep.baseWidth * scale;
      peep.height = peep.baseHeight * scale;
      peep.alpha = 1;
      peep.rotation = 0;

      // Precise ground anchoring:
      // In the spritesheet (324px height), visible illustrations end at ~287px (37px transparent bottom gap).
      // Adding `37 * scale` perfectly aligns the visible bottom of the bust with currentStage.height.
      // An extra submerge offset (+ 8px to 18px based on depth) sinks the flat cut of the bust below the canvas edge,
      // guaranteeing that the torso cutoff is NEVER visible floating in mid-air!
      const bottomTransparentGap = 37 * scale;
      const submergeOffset = 8 + depth * 12;
      const startY = currentStage.height - peep.height + bottomTransparentGap + submergeOffset;

      let startX: number;
      let endX: number;

      if (direction === 1) {
        startX = -peep.width;
        endX = currentStage.width + peep.width * 0.2;
        peep.scaleX = 1;
      } else {
        startX = currentStage.width + peep.width;
        endX = -peep.width * 0.2;
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;

      // Parallax effect: background peeps walk slightly slower; foreground peeps walk slightly faster
      const speedMultiplier = 0.85 + depth * 0.35;
      const xDuration = (currentStage.width / 110) / speedMultiplier;
      const bounceHeight = 2.0 + depth * 2.0;

      return {
        startX,
        startY,
        endX,
        xDuration,
        bounceHeight
      };
    };

    const normalWalk = ({ peep, props }: { peep: Peep; props: PeepProps }) => {
      const { startY, endX, xDuration, bounceHeight } = props;
      const yDuration = 0.24;

      const tl = gsap.timeline();
      tl.timeScale(randomRange(0.85, 1.25));
      tl.to(
        peep,
        {
          duration: xDuration,
          x: endX,
          ease: 'none'
        },
        0
      );
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: Math.ceil(xDuration / yDuration),
          yoyo: true,
          y: startY - bounceHeight,
          ease: 'power1.inOut'
        },
        0
      );

      return tl;
    };

    const walks = [normalWalk];

    // FACTORY FUNCTIONS
    const createPeep = ({
      image,
      rect
    }: {
      image: HTMLImageElement;
      rect: number[];
    }): Peep => {
      const peep: Peep = {
        image,
        rect: [],
        baseWidth: rect[2],
        baseHeight: rect[3],
        width: rect[2],
        height: rect[3],
        scale: 1,
        alpha: 1,
        rotation: 0,
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        walk: null,
        setRect: (r: number[]) => {
          peep.rect = r;
          peep.baseWidth = r[2];
          peep.baseHeight = r[3];
          peep.width = r[2] * peep.scale;
          peep.height = r[3] * peep.scale;
        },
        render: (c: CanvasRenderingContext2D) => {
          if (peep.alpha !== undefined && peep.alpha <= 0.001) {
            return;
          }
          c.save();
          if (typeof peep.alpha === 'number') {
            c.globalAlpha = Math.max(0, Math.min(1, peep.alpha));
          }
          if (peep.rotation) {
            const cx = peep.x + (peep.scaleX === 1 ? peep.width / 2 : -peep.width / 2);
            const cy = peep.y + peep.height / 2;
            c.translate(cx, cy);
            c.rotate((peep.rotation * Math.PI) / 180);
            c.translate(-cx, -cy);
          }
          c.translate(peep.x, peep.y);
          c.scale(peep.scaleX * peep.scale, peep.scale);
          c.drawImage(
            peep.image,
            peep.rect[0],
            peep.rect[1],
            peep.rect[2],
            peep.rect[3],
            0,
            0,
            peep.baseWidth,
            peep.baseHeight
          );
          c.restore();
        }
      };

      peep.setRect(rect);
      return peep;
    };

    // MAIN
    const img = document.createElement('img');

    const allPeeps: Peep[] = [];
    const availablePeeps: Peep[] = [];
    const crowd: Peep[] = [];

    const createPeeps = () => {
      const { naturalWidth: width, naturalHeight: height } = img;
      if (!width || !height) return;
      const total = rows * cols;
      const rectWidth = width / rows;
      const rectHeight = height / cols;

      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep({
            image: img,
            rect: [
              (i % rows) * rectWidth,
              ((i / rows) | 0) * rectHeight,
              rectWidth,
              rectHeight
            ]
          })
        );
      }
    };

    // Responsive crowd density: 6-8 on mobile, 10-14 on desktop for clean visual hierarchy
    const getMaxCrowd = () => Math.min(14, Math.max(6, Math.floor(stage.width / 110)));

    const addPeepToCrowd = (): Peep | null => {
      if (!availablePeeps.length) return null;
      const peep = removeRandomFromArray(availablePeeps);
      const walk = getRandomFromArray(walks)({
        peep,
        props: resetPeep({
          peep,
          stage
        })
      }).eventCallback('onComplete', () => {
        removePeepFromCrowd(peep);
        if (crowd.length < getMaxCrowd()) {
          addPeepToCrowd();
        }
      });

      peep.walk = walk;
      crowd.push(peep);
      // Sort by anchorY so background characters are rendered behind foreground characters
      crowd.sort((a, b) => a.anchorY - b.anchorY);

      return peep;
    };

    const removePeepFromCrowd = (peep: Peep) => {
      removeItemFromArray(crowd, peep);
      availablePeeps.push(peep);
    };

    const initCrowd = () => {
      const max = getMaxCrowd();
      for (let i = 0; i < max && availablePeeps.length; i++) {
        const p = addPeepToCrowd();
        if (p && p.walk) {
          p.walk.progress(Math.random());
        }
      }
    };

    const render = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      crowd.forEach((peep) => {
        peep.render(ctx);
      });

      ctx.restore();
    };

    const resize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      canvas.width = stage.width * dpr;
      canvas.height = stage.height * dpr;

      crowd.forEach((peep) => {
        if (peep.walk) peep.walk.kill();
      });

      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);

      initCrowd();
    };

    let isVisible = true;
    let observer: IntersectionObserver | null = null;

    const startTicker = () => {
      gsap.ticker.add(render);
    };

    const stopTicker = () => {
      gsap.ticker.remove(render);
    };

    const init = () => {
      createPeeps();
      resize();

      // UI/UX Pro Max Performance: Only run ticker when canvas is visible in viewport!
      if ('IntersectionObserver' in window && canvas) {
        observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            isVisible = entry.isIntersecting;
            if (isVisible) {
              startTicker();
            } else {
              stopTicker();
            }
          },
          { threshold: 0.05 }
        );
        observer.observe(canvas);
      } else {
        startTicker();
      }
    };

    if (img.complete && img.naturalWidth) {
      init();
    } else {
      img.addEventListener('load', init);
      img.src = src;
    }

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    // Double-click / Double-tap crowd disperse interaction
    const stageElement = canvas.parentElement;
    let isDispersed = false;
    let returnTimeout: ReturnType<typeof setTimeout> | null = null;

    const triggerDisperse = (clientX: number, _clientY: number) => {
      if (isDispersed || crowd.length === 0) return;
      isDispersed = true;

      const stageRect = stageElement ? stageElement.getBoundingClientRect() : { left: 0, top: 0 };
      const clickX = clientX - stageRect.left;

      crowd.forEach((peep) => {
        if (peep.walk) {
          peep.walk.pause();
          peep.walk.kill();
          peep.walk = null;
        }

        // Parting Scatter: left peeps slide far left, right peeps slide far right
        const isLeft = peep.x < clickX;
        const partingDistance = stage.width * 0.55 + randomRange(40, 160);
        const targetX = isLeft ? peep.x - partingDistance : peep.x + partingDistance;
        const upwardHop = peep.y - randomRange(10, 35);
        const scatterRot = (isLeft ? -1 : 1) * randomRange(5, 18);

        gsap.to(peep, {
          duration: 1.2,
          x: targetX,
          y: upwardHop,
          rotation: scatterRot,
          alpha: 0,
          ease: 'power3.inOut'
        });
      });

      if (returnTimeout) clearTimeout(returnTimeout);
      returnTimeout = setTimeout(() => {
        crowd.forEach((peep, i) => {
          const props = resetPeep({ stage, peep });
          peep.rotation = 0;
          peep.alpha = 0;

          const walk = getRandomFromArray(walks)({
            peep,
            props
          }).eventCallback('onComplete', () => {
            removePeepFromCrowd(peep);
            if (crowd.length < getMaxCrowd() && !isDispersed) {
              addPeepToCrowd();
            }
          });

          // Spread out across stage so they return organically
          walk.progress(Math.random() * 0.85);
          peep.walk = walk;

          gsap.to(peep, {
            duration: 1.2,
            alpha: 1,
            delay: i * 0.08,
            ease: 'power2.inOut'
          });
        });

        isDispersed = false;
      }, 8000);
    };

    const handleDblClick = (e: MouseEvent) => {
      triggerDisperse(e.clientX, e.clientY);
    };

    let lastTap = 0;
    const handleTouchEnd = (e: TouchEvent) => {
      const now = performance.now();
      if (now - lastTap < 350) {
        const touch = e.changedTouches[0];
        if (touch) {
          triggerDisperse(touch.clientX, touch.clientY);
        }
        lastTap = 0;
      } else {
        lastTap = now;
      }
    };

    if (stageElement) {
      stageElement.addEventListener('dblclick', handleDblClick);
      stageElement.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    return () => {
      if (returnTimeout) clearTimeout(returnTimeout);
      if (stageElement) {
        stageElement.removeEventListener('dblclick', handleDblClick);
        stageElement.removeEventListener('touchend', handleTouchEnd);
      }
      if (observer) observer.disconnect();
      img.removeEventListener('load', init);
      window.removeEventListener('resize', handleResize);
      stopTicker();
      crowd.forEach((peep) => {
        if (peep.walk) peep.walk.kill();
      });
    };
  }, [src, rows, cols]);

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        'absolute bottom-0 inset-x-0 h-full w-full pointer-events-none select-none',
        className
      )}
    />
  );
};

export interface Skiper39Props {
  className?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  showText?: boolean;
  src?: string;
  backgroundText?: string;
}

export function Skiper39({
  className,
  title,
  subtitle,
  badge,
  showText = false,
  src = '/peeps.png',
  backgroundText = APP_NAME
}: Skiper39Props) {
  return (
    <div
      aria-label='Animasi Civitas Akademika UNJ'
      className={cn(
        'relative w-full overflow-hidden bg-background dark:bg-black transition-colors',
        className
      )}
    >
      {/* Editorial Header (Only rendered when showText is explicitly true) */}
      {showText && title && (
        <div className='relative z-10 mx-auto max-w-4xl px-4 pt-8 sm:pt-10 pb-2 text-center space-y-2'>
          {badge && (
            <span className='inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-primary px-3 py-0.5 rounded-full bg-primary/10 border border-primary/20'>
              <span className='size-1.5 rounded-full bg-primary animate-pulse' />
              {badge}
            </span>
          )}
          <h2 className='text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-foreground'>
            {title}
          </h2>
          {subtitle && (
            <p className='text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed'>
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Walking Stage Area: Grounded baseline with background TechText */}
      <div
        className='relative h-[180px] sm:h-[220px] md:h-[260px] w-full overflow-hidden cursor-pointer select-none group'
        title='Klik 2x untuk membubarkan orang yang lalu lalang (kembali dalam 8 detik)'
      >
        {/* Subtle interaction cue on hover */}
        <div className='absolute top-2 right-3 z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-background/85 dark:bg-zinc-900/85 border border-border/50 text-muted-foreground backdrop-blur-sm shadow-xs hidden sm:flex items-center gap-1.5'>
          <span className='size-1.5 rounded-full bg-primary animate-pulse' />
          <span>Klik 2x untuk bubarkan kerumunan</span>
        </div>

        {/* Layer 0: Background TechText with enhanced dark mode visibility and smooth bottom gradient */}
        <div
          className='absolute inset-0 z-0 flex items-center justify-center pointer-events-auto opacity-90 dark:opacity-95 select-none transition-opacity'
          style={{
            maskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 65%, rgba(0, 0, 0, 0.4) 88%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 65%, rgba(0, 0, 0, 0.4) 88%, transparent 100%)'
          }}
        >
          <TechText
            text={backgroundText}
            color='currentColor'
            accentColor='#AFF33E'
            fontWeight={800}
            fontSize={195}
            letterSpacing={0.045}
            lineStyle='dashed'
            dashLength={6}
            dashGap={3}
            strokeWidth={2}
            sweep={true}
            speed={0.7}
            labels={false}
            guides={false}
            className='text-foreground/35 dark:text-white/80'
          />
        </div>

        {/* Layer 1: Foreground CrowdCanvas (Walking People in front of the text) */}
        <CrowdCanvas
          src={src}
          rows={15}
          cols={7}
          className='z-10'
        />

        {/* Subtle sidewalk baseline */}
        <div
          className='pointer-events-none absolute bottom-0 inset-x-0 border-b border-border/40 z-20'
          aria-hidden='true'
        />
      </div>
    </div>
  );
}

export { CrowdCanvas };
export default Skiper39;
