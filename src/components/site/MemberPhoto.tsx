import Image from 'next/image';
import type { TeamMember } from '@/lib/types';

const SHORT = 'M128 188C118 104 158 82 205 84C260 85 284 122 272 188C267 162 259 148 247 141C214 150 172 147 151 139C139 151 133 168 128 188Z';
const SWEPT = 'M127 190C108 112 156 70 216 78C272 82 290 130 273 192C268 160 252 136 232 127C208 150 164 151 141 149C133 160 131 174 127 190Z';
const FRINGE = 'M131 186C130 122 178 100 214 105C254 110 272 142 269 186C254 154 230 138 207 133C182 152 150 158 131 186Z';
const LONG = 'M110 336C94 200 106 80 200 78C294 80 306 200 290 336C272 348 250 338 246 300H154C150 338 128 348 110 336Z';
const BEARD = 'M133 204C136 262 168 284 200 284C232 284 264 262 267 204C258 232 238 238 200 236C162 238 142 232 133 204Z';

/** Plain drawn portraits, shown until an admin uploads a photo. */
const LOOKS = [
  { skin: '#c98f68', hair: '#241d1a', suit: '#1c3f14', tie: '#4aa329', front: SHORT, beard: true },
  { skin: '#d9a57e', hair: '#2e221d', suit: '#0f3d7c', tie: '', front: FRINGE, back: LONG },
  { skin: '#b57d57', hair: '#1d1917', suit: '#3d4a45', tie: '#0f5cba', front: SWEPT, glasses: true },
  { skin: '#cf9870', hair: '#3a2720', suit: '#2b661a', tie: '', front: FRINGE, bun: true },
  { skin: '#a8714e', hair: '#1b1716', suit: '#0e2f60', tie: '#6cbd49', front: SHORT },
];

function DrawnPortrait({ index }: { index: number }) {
  const look = LOOKS[index % LOOKS.length];
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="400" height="480" fill="#dfeed6" />
      <circle cx="200" cy="205" r="172" fill="#c5e2b4" />
      {look.back && <path d={look.back} fill={look.hair} />}
      {look.bun && <circle cx="200" cy="84" r="32" fill={look.hair} />}
      <path d="M30 480C32 378 96 342 170 322H230C304 342 368 378 370 480Z" fill={look.suit} />
      <path d="M158 322H242L200 480Z" fill="#fff" />
      <path d="M172 250H228V316C222 344 178 344 172 316Z" fill={look.skin} />
      <path d="M172 262C188 288 212 288 228 262V286C212 304 188 304 172 286Z" fill="#000" opacity=".12" />
      {look.tie && <path d="M189 352H211L215 366L208 376L217 440L200 474L183 440L192 376L185 366Z" fill={look.tie} />}
      <path d="M160 318L200 480H122L112 346Z" fill={look.suit} />
      <path d="M240 318L200 480H278L288 346Z" fill={look.suit} />
      <path d="M160 318L200 480M240 318L200 480" stroke="#000" strokeOpacity=".25" strokeWidth="3" fill="none" />
      <ellipse cx="131" cy="200" rx="12" ry="19" fill={look.skin} />
      <ellipse cx="269" cy="200" rx="12" ry="19" fill={look.skin} />
      <ellipse cx="200" cy="192" rx="69" ry="86" fill={look.skin} />
      {look.beard && <path d={BEARD} fill={look.hair} />}
      <path d={look.front} fill={look.hair} />
      {look.glasses && (
        <g fill="#fff" fillOpacity=".25" stroke="#1d1917" strokeWidth="5">
          <rect x="142" y="180" width="48" height="36" rx="12" />
          <rect x="210" y="180" width="48" height="36" rx="12" />
          <path d="M190 194H210" />
        </g>
      )}
    </svg>
  );
}

/** Fills its positioned parent. */
export function MemberPhoto({ member, index, sizes }: { member: Pick<TeamMember, 'name' | 'photoUrl'>; index: number; sizes: string }) {
  if (!member.photoUrl) return <DrawnPortrait index={index} />;
  return <Image src={member.photoUrl} alt={member.name} fill sizes={sizes} className="object-cover object-top" />;
}
