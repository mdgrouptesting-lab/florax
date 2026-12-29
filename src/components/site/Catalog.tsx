'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { PIPES, TANK, type CatalogItem } from '@/content/catalog';
import { cn } from '@/lib/utils';
import { EnquiryButton } from './EnquiryButton';

function Choices({ label, options, picked, onToggle }: { label: string; options: string[]; picked: string[]; onToggle: (option: string) => void }) {
  return (
    <fieldset className="mt-6">
      <legend className="text-[14px] font-semibold text-slate-800">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const on = picked.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(option)}
              className={cn(
                'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-[15px] font-semibold transition',
                on ? 'border-brand-700 bg-brand-700 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-brand-500 hover:bg-brand-50',
              )}
            >
              {on && <Check size={15} />}
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function PipeRow({ pipe }: { pipe: CatalogItem }) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (size: string) => setPicked((p) => (p.includes(size) ? p.filter((s) => s !== size) : [...p, size]));
  // Keep the order of the lists, not the order of clicking.
  const chosen = [...(pipe.capacities ?? []), ...pipe.sizes].filter((s) => picked.includes(s));

  return (
    <article id={pipe.id} className="grid scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft md:grid-cols-[300px_1fr]">
      <div className="flex h-64 items-end justify-center bg-gradient-to-b from-brand-50 to-brand-200 px-6 pt-6 md:h-full md:min-h-[320px]">
        <Image src={pipe.image.src} width={pipe.image.width} height={pipe.image.height} alt={`FlowRax ${pipe.name}`} className="h-full max-h-[320px] w-auto object-contain object-bottom" />
      </div>
      <div className="p-6 sm:p-9">
        <p className="text-[14px] font-semibold text-brand-700">{pipe.use}</p>
        <h2 className="mt-1 text-[26px] font-bold leading-tight text-slate-900 sm:text-[30px]">{pipe.name}</h2>
        <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-slate-600">{pipe.description}</p>
        {pipe.capacities && <Choices label="Choose the capacity" options={pipe.capacities} picked={picked} onToggle={toggle} />}
        <Choices
          label={pipe.option === 'layer' ? 'Choose the number of layers' : 'Choose the sizes you need'}
          options={pipe.sizes}
          picked={picked}
          onToggle={toggle}
        />
        <EnquiryButton className="mt-7" message={`Please send me the price for: ${pipe.name}${chosen.length ? `, ${pipe.option === 'size' ? 'size ' : ''}${chosen.join(', ')}` : ''}.`}>
          {chosen.length ? `Ask for price (${chosen.length} ${pipe.option === 'layer' ? 'option' : 'size'}${chosen.length === 1 ? '' : 's'})` : 'Ask for price'}
        </EnquiryButton>
      </div>
    </article>
  );
}

export function Catalog() {
  return (
    <div className="grid gap-6">
      {[...PIPES, TANK].map((p) => (
        <PipeRow key={p.id} pipe={p} />
      ))}
    </div>
  );
}
