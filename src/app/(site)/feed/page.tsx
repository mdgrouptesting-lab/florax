import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { FeedList } from '@/components/site/FeedList';
import { Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Feed', description: 'Photos, videos and updates from our team.' };

export default function Page() {
  return (
    <>
      <PageHero title="FlowRax feed" subtitle="Photos, videos and updates from our team." crumbs={[{ label: 'Feed' }]} />
      <Section>
        <div className="container">
          <FeedList />
        </div>
      </Section>
    </>
  );
}
