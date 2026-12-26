import Link from 'next/link';
import { site } from '@/content/site';

export function Logo() {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="group flex shrink-0 items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-12" aria-hidden>
        <g transform="rotate(-35 20 20)">
        <rect x="6" y="11" width="22" height="18" fill="#12834f"/>
        <ellipse cx="6" cy="20" rx="4.5" ry="9" fill="#12834f"/>
        <rect x="5" y="14" width="22" height="3" fill="#5fcf98"/>
        <path d="M26 8.5h5v23h-5a6 11.5 0 0 1 0-23Z" fill="#0b5f39"/>
        <ellipse cx="31" cy="20" rx="6" ry="11.5" fill="#22a366"/>
        <ellipse cx="31" cy="20" rx="4" ry="7.8" fill="#062c1b"/>
        </g>
      </svg>
      <span className="text-[21px] font-extrabold tracking-[-0.04em] text-slate-900">florax</span>
    </Link>
  );
}
