'use client';

import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Switches light and dark. The choice is kept in the browser and applied in app/layout before first paint. */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Light / dark mode"
      className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-full transition', className)}
    >
      <Moon size={19} className="dark:hidden" />
      <Sun size={19} className="hidden dark:block" />
    </button>
  );
}
