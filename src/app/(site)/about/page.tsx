import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { PipesGraphic } from '@/components/site/PipeGraphics';
import { LinkButton, Section, SectionHeading } from '@/components/ui';
import { about, site } from '@/content/site';

export const metadata: Metadata = { title: 'About', description: about.intro };

export default function AboutPage() {
  const facts = [
    ['Phone', site.phone],
    ['Email', site.email],
    ['Address', site.address],
    ['Hours', site.hours],
    ['GSTIN', site.gstin],
  ].filter(([, v]) => v);

  return (
    <>
      <PageHero title="About Florax" subtitle={about.intro} crumbs={[{ label: 'About' }]} />
      <Section>
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-4">Who we are</span>
            <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              A manufacturer you can order from directly
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.85] text-slate-700">{about.body}</p>
            {facts.length > 0 && (
              <dl className="mt-6 space-y-2 text-[14px]">
                {facts.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[90px_1fr] gap-3">
                    <dt className="font-semibold text-slate-500">{k}</dt>
                    <dd className="break-words text-slate-800">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/products">See our products</LinkButton>
              <LinkButton href="/dealer" variant="outline">
                Become a dealer
              </LinkButton>
            </div>
          </div>
          <div className="relative aspect-[6/5] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <div className="absolute inset-0 bg-grid-light [background-size:24px_24px]" />
            <PipesGraphic />
          </div>
        </div>
      </Section>
      <Section className="border-t border-slate-200 bg-slate-50">
        <div className="container">
          <SectionHeading eyebrow="What matters to us" title="How we work" />
          <div className="grid gap-6 lg:grid-cols-3">
            {about.values.map((v) => (
              <article key={v.title} className="surface p-7">
                <h3 className="text-lg font-bold text-slate-900">{v.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-600">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
