'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Icons } from '@/components/icons';
import { Toggle } from '@/components/ui/toggle';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Kbd } from '@/components/ui/kbd';
import { startThemeTransition } from '@/lib/theme-transition';

const emptySubscribe = () => () => {};

export function ThemeModeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false);

  const isDark = mounted && resolvedTheme === 'dark';

  const handleThemeToggle = React.useCallback(
    (e?: React.MouseEvent | MouseEvent) => {
      const newMode = resolvedTheme === 'dark' ? 'light' : 'dark';
      // Circular reveal from the click point (falls back to center for the
      // keyboard shortcut, which passes no event).
      startThemeTransition(() => setTheme(newMode), e);
    },
    [resolvedTheme, setTheme]
  );

  // Cmd/Ctrl+Shift+D toggles the theme; kbar separately handles the 'D D' sequence
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.key || e.key.toLowerCase() !== 'd' || !e.shiftKey || !(e.metaKey || e.ctrlKey)) return;
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      handleThemeToggle();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleThemeToggle]);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Toggle
            variant='outline'
            className='group relative size-9 cursor-pointer data-[state=on]:bg-transparent data-[state=on]:hover:bg-muted data-pressed:bg-transparent data-pressed:hover:bg-muted'
            pressed={isDark}
            onPressedChange={(pressed, eventDetails) => {
              const mouseEv =
                eventDetails?.event && 'clientX' in eventDetails.event
                  ? (eventDetails.event as MouseEvent)
                  : undefined;
              startThemeTransition(() => setTheme(pressed ? 'dark' : 'light'), mouseEv);
            }}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          />
        }
      >
        <Icons.moon
          size={16}
          stroke={2}
          className='shrink-0 scale-0 opacity-0 transition-all duration-300 group-data-[state=on]:scale-100 group-data-[state=on]:opacity-100 group-data-pressed:scale-100 group-data-pressed:opacity-100'
          aria-hidden='true'
        />
        <Icons.sun
          size={16}
          stroke={2}
          className='absolute shrink-0 scale-100 opacity-100 transition-all duration-300 group-data-[state=on]:scale-0 group-data-[state=on]:opacity-0 group-data-pressed:scale-0 group-data-pressed:opacity-0'
          aria-hidden='true'
        />
        <span className='sr-only'>Toggle theme</span>
      </TooltipTrigger>
      <TooltipContent>
        Toggle theme <Kbd>⌘⇧D</Kbd> <Kbd>D D</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}
