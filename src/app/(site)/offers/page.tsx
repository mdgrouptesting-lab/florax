import type { Metadata } from 'next';
import { OfferList } from '@/components/site/OfferList';
import { PageHero } from '@/components/site/PageHero';
import { Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Upcoming Offers', description: 'Current and upcoming offers from FlowRax.' };

export default function Page() {
  return (
    <>
      <PageHero title="Upcoming offers" subtitle="Current and upcoming offers on our pipes, fittings and tanks." crumbs={[{ label: 'Upcoming Offers' }]} />
      <Section>
        <div className="container">
          <OfferList />
        </div>
      </Section>
    </>
  );
}
