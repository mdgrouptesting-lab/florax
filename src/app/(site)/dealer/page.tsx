import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { DealerForm } from '@/components/site/DealerForm';
import { Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Become a Dealer', description: 'Fill in the form and our team will contact you about supplying your area.' };

export default function Page() {
  return (
    <>
      <PageHero title="Become a FlowRax dealer" subtitle="Fill in the form and our team will contact you about supplying your area." crumbs={[{ label: 'Become a Dealer' }]} />
      <Section>
        <div className="container max-w-4xl">
          <DealerForm />
        </div>
      </Section>
    </>
  );
}
