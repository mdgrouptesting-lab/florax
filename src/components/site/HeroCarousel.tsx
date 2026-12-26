'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Handshake,
  MapPin,
  Newspaper,
  Ruler,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { DealerGraphic, FeedGraphic, FloatChip, PipesGraphic } from './PipeGraphics';

interface Slide {
  kicker: string;
  title: [string, string, string?];
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  tags: string[];
  art: React.ReactNode;
}

const SLIDES: Slide[] = [
  {
    kicker: 'Pipe manufacturing',
    title: ['Pipes made to ', 'carry more', ', for longer'],
    body: 'Florax manufactures pipes and supplies them directly to homes, sites and businesses. Pick a size, order online and follow it to dispatch.',
    primary: { label: 'Shop Pipes', href: '/products' },
    secondary: { label: 'About Florax', href: '/about' },
    tags: ['Order online', 'Pay by UPI', 'Track your order'],
    art: (
      <>
        <PipesGraphic />
        <FloatChip className="left-4 top-6 sm:left-8">
          <Ruler size={14} className="text-accent-600" /> Choose your size
        </FloatChip>
        <FloatChip className="bottom-6 right-6">
          <Droplets size={14} className="text-brand-600" /> Made for flow
        </FloatChip>
      </>
    ),
  },
  {
    kicker: 'Dealer network',
    title: ['Become a ', 'Florax dealer', ' in your area'],
    body: 'Run a hardware, sanitary or building-material business? Apply online and our team will contact you about supplying your area.',
    primary: { label: 'Apply for Dealership', href: '/dealer' },
    secondary: { label: 'See Products', href: '/products' },
    tags: ['Simple online form', 'Direct from the manufacturer'],
    art: (
      <>
        <DealerGraphic />
        <FloatChip className="left-4 top-6 sm:left-8">
          <Handshake size={14} className="text-accent-600" /> Partner with us
        </FloatChip>
        <FloatChip className="bottom-6 right-6">
          <MapPin size={14} className="text-brand-600" /> Your area
        </FloatChip>
      </>
    ),
  },
  {
    kicker: 'Florax feed',
    title: ['See what is happening ', 'on our floor', ''],
    body: 'Photos, videos and updates from Florax: new products, production and dispatches, posted by our own team.',
    primary: { label: 'Open the Feed', href: '/feed' },
    secondary: { label: 'Shop Pipes', href: '/products' },
    tags: ['Photos', 'Videos', 'Announcements'],
    art: (
      <>
        <FeedGraphic />
        <FloatChip className="left-4 top-6 sm:left-8">
          <Camera size={14} className="text-accent-600" /> Photos &amp; videos
        </FloatChip>
        <FloatChip className="bottom-6 right-6">
          <Newspaper size={14} className="text-brand-600" /> Latest updates
        </FloatChip>
      </>
    ),
  },
];

/** How long each slide stays on screen, in milliseconds. */
const INTERVAL = 3000;

/** Light full-width hero carousel: copy on the left, a blueprint illustration on the right. */
export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = SLIDES.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  // Always auto-advance. Any manual change (arrow, dot, swipe, key) resets the
  // timer because the effect re-runs whenever the index changes.
  useEffect(() => {
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white text-slate-900"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1);
        if (e.key === 'ArrowLeft') go(index - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* blueprint backdrop */}
      <div className="absolute inset-0 -z-10 bg-grid-light [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      <div className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-brand-200/60 blur-[120px]" />
      <div className="absolute -bottom-48 right-0 -z-10 h-[460px] w-[460px] rounded-full bg-accent-200/50 blur-[120px]" />

      <div className="mx-auto w-full max-w-[1280px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20">
        {/* every slide sits in the same grid cell, so the section keeps the tallest slide's height */}
        <div className="grid [grid-template-areas:'stack']">
          {SLIDES.map((s, i) => {
            const on = i === index;
            // One h1 for the page; the other slides use h2.
            const Heading = i === 0 ? 'h1' : 'h2';
            return (
              <div
                key={s.kicker}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!on}
                inert={!on}
                className={cn(
                  'grid items-center gap-10 transition-all duration-700 ease-out [grid-area:stack] lg:grid-cols-[1.05fr_1fr] lg:gap-14',
                  on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
                )}
              >
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                    {s.kicker}
                  </span>
                  <Heading className="mt-6 text-balance font-display text-[38px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[52px] lg:text-[60px]">
                    {s.title[0]}
                    <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 bg-clip-text text-transparent">
                      {s.title[1]}
                    </span>
                    {s.title[2]}
                  </Heading>
                  <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-slate-600 sm:text-[17px]">
                    {s.body}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={s.primary.href}
                      className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-600 px-6 text-[15px] font-semibold text-white shadow-lift transition hover:bg-brand-700"
                    >
                      {s.primary.label} <ArrowRight size={16} />
                    </Link>
                    <Link
                      href={s.secondary.href}
                      className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-slate-800 transition hover:border-brand-500 hover:text-brand-700"
                    >
                      {s.secondary.label}
                    </Link>
                  </div>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] font-medium text-slate-600"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mx-auto aspect-[6/5] w-full max-w-[560px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_40px_90px_-40px_rgba(21,84,225,.45)]">
                  <div className="absolute inset-0 bg-grid-light [background-size:24px_24px]" />
                  {s.art}
                </div>
              </div>
            );
          })}
        </div>

        {/* controls */}
        <div className="mt-10 flex items-center gap-5 lg:mt-12">
          <div className="flex gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.kicker}
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${s.kicker}`}
                aria-current={i === index}
                className="group relative h-1.5 w-10 overflow-hidden rounded-full bg-slate-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 sm:w-14"
              >
                <span
                  key={i === index ? `on-${index}` : 'off'}
                  className={cn(
                    'absolute inset-y-0 left-0 rounded-full bg-brand-600',
                    i === index ? 'w-full' : 'w-0 group-hover:w-1/3',
                    i === index && 'animate-[grow_3s_linear_both]',
                  )}
                  // keep the progress bar in step with INTERVAL
                  style={i === index ? { animationDuration: `${INTERVAL}ms` } : undefined}
                />
              </button>
            ))}
          </div>
          <span className="font-mono text-[12px] text-slate-500">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 outline-none transition hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 outline-none transition hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
