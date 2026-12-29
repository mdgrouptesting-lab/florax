import type { Metadata } from 'next';
import { Catalog } from '@/components/site/Catalog';
import { PageHero } from '@/components/site/PageHero';
import { ProductGrid } from '@/components/site/ProductGrid';
import { RangeCards } from '@/components/site/RangeCards';
import { RANGE } from '@/content/catalog';

export const metadata: Metadata = {
  title: 'Products',
  description: 'PVC conduit, UPVC plumbing and agricultural PVC pipes, and water tanks in up to 10 layers, from FlowRax.',
};

export default function Page() {
  return (
    <>
      <PageHero title="Our products" subtitle="Pick a pipe or tank, choose your options and ask us for the price." crumbs={[{ label: 'Products' }]} />
      <div className="container space-y-20 py-16 sm:py-20">
        <Catalog />
        <ProductGrid title="Buy online" />
        <section>
          <h2 className="mb-7 text-[28px] font-bold tracking-tight text-slate-900 sm:text-[36px]">Fittings and solvent cement</h2>
          <RangeCards items={RANGE.filter((r) => !r.href)} />
        </section>
      </div>
    </>
  );
}
