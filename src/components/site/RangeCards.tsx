import Image from 'next/image';
import { LinkButton } from '@/components/ui';
import { RANGE, type RangeItem } from '@/content/catalog';
import { cn } from '@/lib/utils';
import { EnquiryButton } from './EnquiryButton';

/** Tanks, fittings and solvent cement. */
export function RangeCards({ items = RANGE }: { items?: RangeItem[] }) {
  return (
    <div className={cn('grid gap-5', items.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
      {items.map((r) => (
        <article key={r.name} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="flex h-60 items-end justify-center bg-gradient-to-b from-brand-50 to-brand-200 px-6 pt-6">
            <Image src={r.image.src} width={r.image.width} height={r.image.height} alt={`FlowRax ${r.name.toLowerCase()}`} className="max-h-full w-auto object-contain object-bottom" />
          </div>
          <div className="flex flex-1 flex-col items-start p-6">
            <h3 className="text-[19px] font-bold text-slate-900">{r.name}</h3>
            <p className="mb-5 mt-1.5 flex-1 text-[15px] leading-relaxed text-slate-600">{r.body}</p>
            {r.href ? (
              <LinkButton href={r.href} variant="outline">
                Choose size and layers
              </LinkButton>
            ) : (
              <EnquiryButton variant="outline" message={`Please send me the options and price for: ${r.name}.`}>
                Ask for options
              </EnquiryButton>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
