import type { Metadata } from 'next';
import { Catalog } from '@/components/site/Catalog';
import { PageHero } from '@/components/site/PageHero';
import { ProductGrid } from '@/components/site/ProductGrid';
import { RangeCards } from '@/components/site/RangeCards';

export const metadata: Metadata = {
  title: 'Products',
  description: 'PVC conduit, UPVC plumbing and agricultural PVC pipes from FlowRax, with every size we make.',
};

export default function Page() {
  return (
    <>
      <PageHero title="Our products" subtitle="Pick a pipe, choose your sizes and ask us for the price." crumbs={[{ label: 'Products' }]} />
      <div className="container space-y-20 py-16 sm:py-20">
        <Catalog />
        <ProductGrid title="Buy online" />
        <section>
          <h2 className="mb-7 text-[28px] font-bold tracking-tight text-slate-900 sm:text-[36px]">Tanks, fittings and solvent cement</h2>
          <RangeCards />
        </section>
      </div>
    </>
  );
}
