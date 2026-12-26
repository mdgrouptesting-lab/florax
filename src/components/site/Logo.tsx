import Link from 'next/link';
import { site } from '@/content/site';

export function Logo() {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="group flex shrink-0 items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9 transition-transform duration-500 group-hover:rotate-90" aria-hidden>
        <circle cx="20" cy="20" r="18" fill="#12834f" />
        <circle cx="20" cy="20" r="12" fill="#fff" />
        <path d="M8.6 21.5c3.800-3 7.600 3 11.400 0s7.600-3 11.400 0A11.500 11.500 0 0 1 8.600 21.500Z" fill="#22a366" />
      </svg>
      <span className="text-[21px] font-extrabold tracking-[-0.04em] text-slate-900">florax</span>
    </Link>
  );
}
