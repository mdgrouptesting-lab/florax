import { ArrowRight, CreditCard, Handshake, MousePointerClick, ShieldCheck, Truck } from 'lucide-react';
import { HeroCarousel } from '@/components/site/HeroCarousel';
import { PipesGraphic } from '@/components/site/PipeGraphics';
import { ProductGrid } from '@/components/site/ProductGrid';
import { LinkButton, Section, SectionHeading } from '@/components/ui';
import { about } from '@/content/site';

const STEPS = [
  { icon: MousePointerClick, title: 'Choose your pipe', body: 'Browse the range and pick the product, size and quantity.' },
  { icon: CreditCard, title: 'Pay by UPI', body: 'Scan the QR code, then send the reference number and screenshot.' },
  { icon: ShieldCheck, title: 'We verify', body: 'Our team checks the payment and confirms your order.' },
  { icon: Truck, title: 'We dispatch', body: 'Follow the order status from your account until delivery.' },
];

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      <Section className="bg-slate-50">
        <div className="container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              className="mb-0"
              eyebrow="Products"
              title="Buy direct from the manufacturer"
              description="Our latest pipes, with prices per unit."
            />
            <LinkButton href="/products" variant="outline">
              View all <ArrowRight size={15} />
            </LinkButton>
          </div>
          <ProductGrid limit={3} />
        </div>
      </Section>

      <Section>
        <div className="container">
          <SectionHeading eyebrow="How it works" title="From order to delivery in four steps" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-soft"
              >
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lift">
                  <s.icon size={26} />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-accent-400 text-[12px] font-bold text-ink-900">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-[18px] font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[6/5] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <div className="absolute inset-0 bg-grid-light [background-size:24px_24px]" />
            <PipesGraphic />
          </div>
          <div>
            <SectionHeading align="left" className="mb-0" eyebrow="About Florax" title="We make pipes, and make them easy to buy" description={about.intro} />
            <LinkButton href="/about" variant="outline" className="mt-8">
              More about us <ArrowRight size={15} />
            </LinkButton>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container">
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-accent-50 px-7 py-14 sm:px-14">
            <div className="absolute inset-0 -z-10 bg-grid-light [background-size:40px_40px]" />
            <Handshake size={34} className="text-brand-600" />
            <h2 className="mt-4 text-balance text-[28px] font-bold leading-tight text-slate-900 sm:text-[38px]">
              Sell Florax pipes in your area
            </h2>
            <p className="mt-3 max-w-xl text-[16px] text-slate-600">
              Tell us about your business and the area you cover. Our team will get in touch.
            </p>
            <LinkButton href="/dealer" size="lg" className="mt-8">
              Apply for dealership <ArrowRight size={16} />
            </LinkButton>
          </div>
        </div>
      </Section>
    </>
  );
}
