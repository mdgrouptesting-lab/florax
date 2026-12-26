import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function FloatChip({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        'absolute inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-[12.5px] font-semibold text-slate-700 shadow-soft',
        className,
      )}
    >
      {children}
    </span>
  );
}

const svg = 'absolute inset-0 h-full w-full';

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8ecaff" />
        <stop offset=".45" stopColor="#338bff" />
        <stop offset="1" stopColor="#1846b6" />
      </linearGradient>
      <linearGradient id={`${id}-a`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fce588" />
        <stop offset=".5" stopColor="#f0b429" />
        <stop offset="1" stopColor="#cb6e17" />
      </linearGradient>
    </defs>
  );
}

/** One horizontal pipe with an open end on the right. */
function Pipe({ x, y, w, r, fill }: { x: number; y: number; w: number; r: number; fill: string }) {
  return (
    <g>
      <path
        d={`M${x} ${y - r}H${x + w}V${y + r}H${x}A${r * 0.4} ${r} 0 0 1 ${x} ${y - r}Z`}
        fill={fill}
      />
      <rect x={x + 26} y={y - r} width="10" height={r * 2} fill="#fff" opacity=".22" />
      <ellipse cx={x + w} cy={y} rx={r * 0.4} ry={r} fill="#d9ecff" />
      <ellipse cx={x + w} cy={y} rx={r * 0.27} ry={r * 0.7} fill="#142757" />
    </g>
  );
}

/** A stack of pipes with a dimension line. */
export function PipesGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 500" className={cn(svg, className)} aria-hidden>
      <Defs id="p1" />
      <ellipse cx="300" cy="416" rx="225" ry="16" fill="#0b1220" opacity=".08" />
      <Pipe x={170} y={172} w={250} r={40} fill="url(#p1-a)" />
      <Pipe x={120} y={262} w={320} r={44} fill="url(#p1-b)" />
      <Pipe x={90} y={360} w={390} r={48} fill="url(#p1-b)" />
      <g stroke="#1554e1" strokeWidth="1.5" fill="none">
        <path d="M90 440H480M90 432v16M480 432v16" strokeDasharray="5 5" />
      </g>
    </svg>
  );
}

/** A manufacturer feeding dealer shops through a pipe network. */
export function DealerGraphic() {
  return (
    <svg viewBox="0 0 600 500" className={svg} aria-hidden>
      <Defs id="p2" />
      <g fill="none" strokeLinejoin="round">
        <path d="M300 205V280M130 350V280H470V350M300 280V350" stroke="#1846b6" strokeWidth="26" />
        <path d="M300 205V280M130 350V280H470V350M300 280V350" stroke="#59acff" strokeWidth="14" />
      </g>
      <path d="M215 205V120l45 28v-28l45 28v-28l80 40v45Z" fill="url(#p2-b)" />
      <path d="M350 142V92h20v60" fill="#1a3f8f" />
      {[130, 300, 470].map((x) => (
        <g key={x}>
          <rect x={x - 50} y="368" width="100" height="62" rx="6" fill="#fff" stroke="#bcdeff" strokeWidth="2" />
          <path d={`M${x - 58} 372l10-26h96l10 26Z`} fill="url(#p2-a)" />
          <rect x={x - 12} y="394" width="24" height="36" fill="#1d6bf5" />
        </g>
      ))}
    </svg>
  );
}

/** A feed of posts. */
export function FeedGraphic() {
  return (
    <svg viewBox="0 0 600 500" className={svg} aria-hidden>
      <Defs id="p3" />
      <rect x="140" y="84" width="320" height="340" rx="22" fill="#fff" stroke="#bcdeff" strokeWidth="2" />
      <circle cx="176" cy="122" r="15" fill="#1d6bf5" />
      <rect x="202" y="110" width="110" height="9" rx="4.5" fill="#3a4153" />
      <rect x="202" y="126" width="70" height="7" rx="3.5" fill="#d5d9e2" />
      <rect x="160" y="154" width="280" height="180" rx="12" fill="#eef6ff" />
      <Pipe x={200} y={214} w={170} r={22} fill="url(#p3-a)" />
      <Pipe x={190} y={274} w={200} r={26} fill="url(#p3-b)" />
      <rect x="160" y="354" width="240" height="9" rx="4.5" fill="#d5d9e2" />
      <rect x="160" y="374" width="170" height="9" rx="4.5" fill="#eceef2" />
    </svg>
  );
}
