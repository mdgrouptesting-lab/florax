import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ProductGrid } from '@/components/site/ProductGrid';
import { Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Products', description: 'Choose a pipe, set your quantity and order online.' };

export default function Page() {
  return (
    <>
      <PageHero title="Our pipes" subtitle="Choose a pipe, set your quantity and order online." crumbs={[{ label: 'Products' }]} />
      <Section>
        <div className="container">
          <ProductGrid />
        </div>
      </Section>
    </>
  );
}
