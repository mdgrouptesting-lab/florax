import { useId } from 'react';
import { cn } from '@/lib/utils';

const R = 58;
const TONES = ['g', 's', 'w', 'g', 'w', 'g', 's', 's', 'g'] as const;

/** Pipe ends: rows of 4, 3 and 2 resting on each other. */
const PIPES = [4, 3, 2].flatMap((count, row) =>
  Array.from({ length: count }, (_, i) => ({
    x: 105 + row * R + i * R * 2,
    y: 400 - row * R * 1.732,
  })),
);

/** A stack of pipes seen from the end, in green, gray and white. */
export function PipesGraphic({ className }: { className?: string }) {
  const id = useId();
  const fill = (name: string) => `url(#${id}${name})`;
  const side = { g: '#0f6941', s: '#66756d', w: '#c6d0ca' };

  return (
    <svg viewBox="0 0 600 500" className={cn('absolute inset-0 h-full w-full', className)} aria-hidden>
      <defs>
        {(
          [
            ['g', '#7cd8a7', '#12834f'],
            ['s', '#c6d0ca', '#66756d'],
            ['w', '#ffffff', '#d3dcd7'],
            ['hole', '#0b100e', '#39443f'],
          ] as const
        ).map(([name, from, to]) => (
          <linearGradient key={name} id={id + name} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
      </defs>
      <ellipse cx="315" cy="462" rx="265" ry="12" fill="#151c19" opacity=".1" />
      {PIPES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y}l64 -34`}
          stroke={side[TONES[i]]}
          strokeWidth={R * 2 - 2}
          strokeLinecap="round"
        />
      ))}
      {PIPES.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={R - 1} fill={fill(TONES[i])} />
          <circle cx={p.x} cy={p.y} r={R * 0.72} fill={fill('hole')} />
          <path
            d={`M${p.x - R * 0.72} ${p.y + 8}a${R * 0.72} ${R * 0.72} 0 0 0 ${R * 1.44} 0Z`}
            fill="#22a366"
            opacity={TONES[i] === 'g' ? 0.75 : 0.25}
          />
        </g>
      ))}
    </svg>
  );
}
