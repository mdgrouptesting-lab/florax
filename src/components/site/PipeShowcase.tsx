'use client';

import { useState } from 'react';
import { BadgeCheck, Camera, Handshake, IndianRupee, MapPin, PackageCheck, Ruler, ShoppingCart, Store, Truck, Video } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PipeHologram } from './PipeHologram';

const VIEWS = [
  { tab: 'Order', dot: 'bg-brand-500', icon: ShoppingCart, title: 'Pick your pipe', status: 'Price shown upfront', a: [Ruler, 'Choose a size'], b: [IndianRupee, 'Pay by UPI'] },
  { tab: 'Track', dot: 'bg-teal-500', icon: Truck, title: 'On its way', status: 'Status in your account', a: [BadgeCheck, 'Payment verified'], b: [PackageCheck, 'Order dispatched'] },
  { tab: 'Dealer', dot: 'bg-amber-500', icon: Handshake, title: 'Sell Florax', status: 'Apply in minutes', a: [Store, 'Your shop'], b: [MapPin, 'Your area'] },
  { tab: 'Feed', dot: 'bg-sky-500', icon: Camera, title: 'From our floor', status: 'Posted by our team', a: [Camera, 'New photo'], b: [Video, 'New video'] },
] as const;

const chip =
  'absolute z-10 flex animate-float items-center gap-2.5 rounded-2xl border border-white bg-white/95 py-2.5 pl-2.5 pr-4 text-[13px] font-semibold text-slate-800 shadow-soft';

/** The 3D pipe on its projector base. The switcher changes the labels around it. */
export function PipeShowcase() {
  const [index, setIndex] = useState(0);
  const view = VIEWS[index];
  const [IconA, textA] = view.a;
  const [IconB, textB] = view.b;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center">
      <div className="relative w-full max-w-[440px]">
        <div aria-hidden className="absolute inset-x-[14%] bottom-[3%] h-[15%]">
          <span className="absolute inset-0 rounded-[50%] bg-brand-400/30 blur-xl" />
          <span className="absolute inset-0 rounded-[50%] border-2 border-brand-500/60" />
          <span className="absolute inset-x-[14%] inset-y-[16%] animate-pulse rounded-[50%] border border-brand-500/70 bg-brand-300/30" />
        </div>
        <div className="relative aspect-square">
          <PipeHologram />
        </div>

        <span className={cn(chip, 'left-0 top-2 sm:-left-6 sm:top-10')}>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white">
            <IconA size={14} />
          </span>
          {textA}
        </span>
        <span className={cn(chip, 'bottom-2 right-0 [animation-delay:-3s] sm:-right-4 sm:bottom-14')}>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-700 text-white">
            <IconB size={14} />
          </span>
          {textB}
        </span>
      </div>

      <div aria-live="polite" className="mt-5 text-center">
        <p className="flex items-center justify-center gap-2 text-[20px] font-bold text-slate-900">
          <view.icon size={19} className="text-brand-700" /> {view.title}
        </p>
        <p className="mt-1 text-[14px] text-slate-600">{view.status}</p>
      </div>

      <div className="mt-5 flex rounded-full border border-white bg-white/90 p-1.5 shadow-soft">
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
