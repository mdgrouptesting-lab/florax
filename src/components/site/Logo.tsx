import Link from 'next/link';
import { cn } from '@/lib/utils';
import { site } from '@/content/site';

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 shadow-lift transition group-hover:scale-105">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden>
          <path d="M9 26V12a4 4 0 0 1 4-4h12" stroke="white" strokeWidth="5" strokeLinejoin="round" />
          <path d="M9 18h9" stroke="white" strokeWidth="5" />
          <path d="M25 4.5v7M5.5 26h7" stroke="#F7C948" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            'block font-display text-[17px] font-extrabold tracking-tight',
            light ? 'text-white' : 'text-slate-900',
          )}
        >
          FLO<span className={light ? 'text-brand-400' : 'text-brand-600'}>RAX</span>
        </span>
        <span
          className={cn(
            'block text-[9.5px] font-semibold uppercase tracking-[0.16em]',
            light ? 'text-slate-400' : 'text-slate-500',
          )}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
