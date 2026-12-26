'use client';

import { useState } from 'react';
import { BadgeCheck, Camera, Handshake, IndianRupee, MapPin, PackageCheck, Ruler, ShoppingCart, Store, Truck, Video } from 'lucide-react';
import { cn } from '@/lib/utils';

const VIEWS = [
  { tab: 'Order', dot: 'bg-brand-500', icon: ShoppingCart, title: 'Pick your pipe', line: 'size · quantity · total', status: 'Price shown upfront', level: 20, a: [Ruler, 'Choose a size'], b: [IndianRupee, 'Pay by UPI'] },
  { tab: 'Track', dot: 'bg-teal-500', icon: Truck, title: 'On its way', line: 'confirmed · dispatched', status: 'Status in your account', level: 76, a: [BadgeCheck, 'Payment verified'], b: [PackageCheck, 'Order dispatched'] },
  { tab: 'Dealer', dot: 'bg-amber-500', icon: Handshake, title: 'Sell Florax', line: 'one short online form', status: 'Apply in minutes', level: 12, a: [Store, 'Your shop'], b: [MapPin, 'Your area'] },
  { tab: 'Feed', dot: 'bg-sky-500', icon: Camera, title: 'From our floor', line: 'photos · videos · news', status: 'Posted by our team', level: 90, a: [Camera, 'New photo'], b: [Video, 'New video'] },
] as const;

const chip =
  'absolute z-10 flex animate-float items-center gap-2.5 rounded-2xl border border-white bg-white/95 py-2.5 pl-2.5 pr-4 text-[13px] font-semibold text-slate-800 shadow-soft';

function Flange() {
  return (
    <div className="relative z-[1] -mx-5 flex h-9 items-center justify-between rounded-lg bg-gradient-to-r from-slate-500 via-slate-200 to-slate-500 px-4 shadow-md">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="h-3 w-3 rounded-full bg-slate-600 shadow-[inset_0_1px_2px_rgba(0,0,0,.6)]" />
      ))}
    </div>
  );
}

/** An upright flanged pipe with a sight glass. The switcher changes what it shows and its fill level. */
export function PipeShowcase() {
  const [index, setIndex] = useState(0);
  const view = VIEWS[index];
  const [IconA, textA] = view.a;
  const [IconB, textB] = view.b;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center">
      <div className="relative w-56 sm:w-64">
        <Flange />
        <div className="relative h-[330px] overflow-hidden bg-gradient-to-r from-ink-950 via-ink-800 to-ink-950 sm:h-[370px]">
          <div
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900 to-brand-700 transition-[height] duration-1000 ease-out"
            style={{ height: `${view.level}%` }}
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-brand-300/80" />
            <div className="pipe-flow-y absolute inset-0 opacity-15" />
          </div>
          <div className="absolute inset-y-0 left-6 w-3 bg-white/10 blur-[2px]" />
          <div aria-live="polite" className="relative flex h-full flex-col items-center justify-center px-5 text-center text-white">
            <span className="relative grid h-24 w-24 place-items-center rounded-full bg-ink-950/50">
              <span className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full border-2 border-dashed border-brand-300/70" />
              <view.icon size={32} strokeWidth={1.7} />
            </span>
            <p className="mt-6 text-[20px] font-bold">{view.title}</p>
            <p className="mt-1.5 font-mono text-[12px] text-slate-200">{view.line}</p>
            <p className="mt-4 rounded-full bg-ink-950/60 px-3.5 py-1.5 text-[12px] font-medium text-brand-200">{view.status}</p>
          </div>
        </div>
        <Flange />

        <span className={cn(chip, '-left-8 top-4 sm:-left-24 sm:top-20')}>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white">
            <IconA size={14} />
          </span>
          {textA}
        </span>
        <span className={cn(chip, '-right-8 -bottom-1 [animation-delay:-3s] sm:-right-24 sm:bottom-24')}>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-700 text-white">
            <IconB size={14} />
          </span>
          {textB}
        </span>
      </div>

      <div className="mt-8 flex rounded-full border border-white bg-white/90 p-1.5 shadow-soft">
        {VIEWS.map((v, i) => (
          <button
            key={v.tab}
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            className={cn(
              'flex min-h-10 items-center gap-1.5 rounded-full px-2 text-[13px] font-semibold transition min-[400px]:gap-2 min-[400px]:px-3.5 sm:px-4',
              i === index ? 'bg-brand-50 text-brand-800 ring-1 ring-brand-300' : 'text-slate-600 hover:text-slate-900',
            )}
          >
            <span className={cn('h-2 w-2 rounded-full', v.dot)} />
            {v.tab}
          </button>
        ))}
      </div>
    </div>
  );
}
