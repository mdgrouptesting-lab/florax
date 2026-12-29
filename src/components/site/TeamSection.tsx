'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { watchPublishedTeam } from '@/lib/queries';
import type { TeamMember } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MemberPhoto } from './MemberPhoto';

const control =
  'grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white text-slate-800 transition hover:border-brand-500 hover:text-brand-700';

/** Company members, one at a time. Managed in /admin/team; hidden while there are none. */
export function TeamSection() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => watchPublishedTeam(setMembers, () => setMembers([])), []);

  const count = members.length;
  if (!count) return null;

  // The list can shrink while the page is open.
  const index = Math.min(current, count - 1);
  const member = members[index];
  const go = (i: number) => setCurrent((i + count) % count);

  return (
    <section className="bg-brand-50 py-16 sm:py-24">
      <div className="container">
        <h2 className="text-balance text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-[46px]">
          The people behind FlowRax
        </h2>

        <div
          className="mt-10 grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="relative mx-auto w-full max-w-[380px]">
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-3xl border-2 border-brand-400" />
            <div key={member.id} className="relative aspect-[4/5] animate-fade-in overflow-hidden rounded-3xl bg-brand-100 shadow-soft">
              <MemberPhoto member={member} index={index} sizes="380px" />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            {count > 1 && (
              <div aria-hidden className="mb-8 flex gap-2">
                {members.map((m, i) => (
                  <span key={m.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-brand-200">
                    {i === index && (
                      // The bar is also the timer: when it is full, the next member shows.
                      // With reduced motion there is no animation, so nothing moves by itself.
                      <span
                        key={index}
                        onAnimationEnd={() => go(index + 1)}
                        style={{ animation: 'grow 6s linear both', animationPlayState: paused || hovered ? 'paused' : 'running' }}
                        className="block h-full w-full rounded-full bg-brand-600"
                      />
                    )}
                  </span>
                ))}
              </div>
            )}

            <div className="min-h-[190px]">
              <p className="inline-block rounded-full bg-brand-700 px-3.5 py-1 text-[14px] font-semibold text-white">{member.role}</p>
              <h3 className="mt-4 break-words text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-[46px]">{member.name}</h3>
              {member.bio && <p className="mt-3 max-w-xl whitespace-pre-line text-[17px] leading-relaxed text-slate-700">{member.bio}</p>}
            </div>

            {count > 1 && (
              <>
                <div className="mt-6 flex gap-2.5">
                  <button type="button" onClick={() => go(index - 1)} aria-label="Previous member" className={control}>
                    <ChevronLeft size={20} />
                  </button>
                  <button type="button" onClick={() => go(index + 1)} aria-label="Next member" className={control}>
                    <ChevronRight size={20} />
                  </button>
                  <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play' : 'Pause'} className={control}>
                    {paused ? <Play size={17} /> : <Pause size={17} />}
                  </button>
                </div>
                <div className="-mx-1 mt-8 flex gap-3 overflow-x-auto px-1 pb-2 pt-1 lg:mt-auto">
                  {members.map((m, i) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Show ${m.name}, ${m.role}`}
                      aria-current={i === index}
                      className={cn(
                        'w-28 shrink-0 overflow-hidden rounded-2xl border-2 bg-white text-left transition sm:w-32',
                        i === index ? 'border-brand-600' : 'border-transparent opacity-70 hover:opacity-100',
                      )}
                    >
                      <span className="relative block aspect-square bg-brand-100">
                        <MemberPhoto member={m} index={i} sizes="128px" />
                      </span>
                      <span className="block truncate px-2.5 py-2 text-[13px] font-semibold text-slate-800">{m.role}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
