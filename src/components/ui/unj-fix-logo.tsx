import * as React from 'react';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/brand';

export interface UnjFixLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  className?: string;
  title?: string;
  /**
   * Aktifkan animasi kedip mata otomatis setiap beberapa detik (default: true)
   */
  animated?: boolean;
  /**
   * Varian warna logo:
   * - 'green' (default): Badan hijau identitas web (var(--primary)) di mode terang & gelap, mata putih dengan pupil & paruh hitam.
   * - 'adaptive': Badan hitam di mode terang, hijau di mode gelap.
   */
  variant?: 'green' | 'adaptive';
  /**
   * 'black-pupil' (default):
   *   Mode Terang: Badan Hitam (#111111), Mata Putih, Pupil & Paruh Hijau identitas web (var(--primary))
   *   Mode Gelap:  Badan Hijau identitas web (var(--primary)), Mata Putih, Pupil & Paruh Hitam (#111111)
   *
   * 'black-ring':
   *   Mode Terang: Badan Hitam (#111111), Ring Putih, Pupil & Paruh Hijau (var(--primary))
   *   Mode Gelap:  Badan Hijau (var(--primary)), Ring Hitam (#111111), Pupil Hijau, Paruh Hitam
   */
  darkVariant?: 'black-pupil' | 'black-ring';
}

/**
 * Logo Resmi KALIBRA (Kepala Burung Hantu / Owl)
 *
 * - Badan selalu HIJAU identitas tema web (`var(--primary)`) baik di Mode Terang maupun Mode Gelap
 * - Ring mata putih dengan pupil dan paruh hitam kontras tinggi
 * - Mata berkedip secara natural setiap beberapa detik (CSS hardware-accelerated)
 */
export function UnjFixLogo({
  size,
  className,
  title = APP_NAME,
  animated = true,
  variant = 'green',
  darkVariant = 'black-pupil',
  ...props
}: UnjFixLogoProps) {
  const isRingDark = darkVariant === 'black-ring';

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='245 240 763 763'
      width={size}
      height={size}
      role='img'
      aria-label={title}
      className={cn('inline-block shrink-0 select-none align-middle overflow-visible', className)}
      {...props}
    >
      <title>{title}</title>

      {/* Badan: Perisai Burung Hantu dengan Telinga V */}
      {/* Default: Hijau identitas tema web (var(--primary)) di mode terang dan gelap */}
      <path
        d='M278 267 L626 441 L975 267 V680 A348.5 323 0 0 1 278 680 Z'
        className={cn(
          'transition-colors duration-200',
          variant === 'green'
            ? 'fill-primary'
            : 'fill-[#111111] dark:fill-primary'
        )}
      />

      {/* Mata Kiri (Outer Ring + Pupil) dengan Animasi Kedip Otomatis */}
      <g
        className={cn(animated && 'animate-owl-blink')}
        style={{
          transformBox: 'fill-box',
          transformOrigin: 'center',
          willChange: animated ? 'transform' : undefined
        }}
      >
        <circle
          cx='475'
          cy='578'
          r='122'
          className={cn(
            'transition-colors duration-200',
            variant === 'green'
              ? 'fill-white'
              : isRingDark
                ? 'fill-white dark:fill-[#111111]'
                : 'fill-white'
          )}
        />
        <circle
          cx='475'
          cy='578'
          r='68'
          className={cn(
            'transition-colors duration-200',
            variant === 'green'
              ? 'fill-[#111111]'
              : isRingDark
                ? 'fill-primary'
                : 'fill-primary dark:fill-[#111111]'
          )}
        />
      </g>

      {/* Mata Kanan (Outer Ring + Pupil) dengan Animasi Kedip Otomatis */}
      <g
        className={cn(animated && 'animate-owl-blink')}
        style={{
          transformBox: 'fill-box',
          transformOrigin: 'center',
          willChange: animated ? 'transform' : undefined
        }}
      >
        <circle
          cx='778'
          cy='578'
          r='122'
          className={cn(
            'transition-colors duration-200',
            variant === 'green'
              ? 'fill-white'
              : isRingDark
                ? 'fill-white dark:fill-[#111111]'
                : 'fill-white'
          )}
        />
        <circle
          cx='778'
          cy='578'
          r='68'
          className={cn(
            'transition-colors duration-200',
            variant === 'green'
              ? 'fill-[#111111]'
              : isRingDark
                ? 'fill-primary'
                : 'fill-primary dark:fill-[#111111]'
          )}
        />
      </g>

      {/* Paruh Berlian Tengah */}
      {/* Mode Terang & Gelap: Hitam (#111111) kontras di atas badan hijau */}
      <polygon
        points='627,662 694,725 627,799 559,725'
        className={cn(
          'transition-colors duration-200',
          variant === 'green'
            ? 'fill-[#111111]'
            : 'fill-primary dark:fill-[#111111]'
        )}
      />
    </svg>
  );
}

export default UnjFixLogo;

