import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgePercent, Handshake } from 'lucide-react';
import { ContourField } from '@/components/site/ContourField';
import { EnquiryButton } from '@/components/site/EnquiryButton';
import { ProductGrid } from '@/components/site/ProductGrid';
import { RangeCards } from '@/components/site/RangeCards';
import { TeamSection } from '@/components/site/TeamSection';
import { LinkButton } from '@/components/ui';
import { PIPES } from '@/content/catalog';
import { about } from '@/content/site';

const STEPS = [
  ['Choose your pipe', 'Pick the type and the sizes you need from our product list.'],
  ['Ask for the price', 'Send the short form or message us on WhatsApp.'],
  ['Confirm your order', 'Our team contacts you to agree the quantity, price and supply.'],
];

const h2 = 'text-balance text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-[46px]';

export default function HomePage() {
  return (
    <>
      <section className="relative isolate -mt-[88px] overflow-hidden pt-[88px]">
        <div className="absolute inset-0 -z-10">
          <ContourField />
        </div>
        <div className="container grid items-end gap-8 pt-10 lg:min-h-[640px] lg:grid-cols-[1fr_1.15fr] lg:pt-6">
          <div className="self-center lg:pb-16">
            <h1 className="text-balance text-[46px] font-extrabold leading-[1] tracking-[-0.04em] text-brand-900 sm:text-[64px] xl:text-[74px]">
              Reliable products <span className="gradient-text">for every project</span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-[18px] leading-relaxed text-slate-700">
              Complete plumbing solutions for builders, contractors, plumbers and businesses, from FlowRax PVC in Agartala.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/products" size="lg">
                See our products
              </LinkButton>
              <EnquiryButton size="lg" variant="outline">
                Book a consultation
              </EnquiryButton>
            </div>
          </div>
          <Image
            src="/brand/hero.webp"
            width={1860}
            height={1462}
            priority
            sizes="(max-width: 1024px) 100vw, 680px"
            alt="FlowRax water tank, PVC pipes, fittings and solvent cement"
            className="mx-auto w-full max-w-[680px]"
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${h2} max-w-xl`}>Pipes for wiring, plumbing and farming</h2>
            <LinkButton href="/products" variant="outline">
              All products and sizes <ArrowRight size={16} />
            </LinkButton>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PIPES.map((p) => (
              <Link key={p.id} href={`/products#${p.id}`} className="group flex flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-brand-50 to-brand-200">
                <span className="p-6 pb-5">
                  <span className="block text-[21px] font-bold leading-tight text-brand-900">{p.name}</span>
                  <span className="mt-1.5 block text-[15px] text-slate-700">{p.use}</span>
                  <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-brand-800">{p.range}</span>
                </span>
                <span className="mt-auto flex h-64 items-end justify-center overflow-hidden">
                  <Image
                    src={p.image.src}
                    width={p.image.width}
                    height={p.image.height}
                    alt=""
                    className="h-full w-auto translate-y-3 object-contain object-bottom transition-transform duration-500 group-hover:translate-y-0"
                  />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-5">
            <RangeCards />
          </div>
        </div>
      </section>

      <div className="container empty:hidden">
        <ProductGrid limit={3} title="Buy online" className="pb-20" />
      </div>

      <section className="bg-brand-700 py-16 text-white sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-balance text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[46px]">How to order from us</h2>
            <EnquiryButton size="lg" variant="outline" className="mt-7 border-transparent bg-white">
              Send a request
            </EnquiryButton>
          </div>
          <ol className="divide-y divide-white/15">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="flex gap-5 py-6 first:pt-0 last:pb-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[18px] font-bold text-brand-700">{i + 1}</span>
                <div>
                  <h3 className="text-[21px] font-bold">{title}</h3>
                  <p className="mt-1 text-[16px] leading-relaxed text-brand-100">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TeamSection />

      <section className="container grid gap-5 py-16 sm:py-24 lg:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-8 lg:row-span-2">
          <h2 className="text-balance text-[28px] font-bold leading-tight text-slate-900">Based in Agartala, Tripura</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-slate-600">{about.intro}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-slate-600">{about.body}</p>
          <LinkButton href="/about" variant="outline" className="mt-7">
            About FlowRax
          </LinkButton>
        </article>
        <article className="flex flex-col items-start rounded-3xl bg-brand-100 p-8 sm:flex-row sm:gap-6 lg:col-span-2">
          <Handshake size={34} className="mb-5 shrink-0 text-brand-700" />
          <div>
            <h2 className="text-[26px] font-bold leading-tight text-slate-900">Sell FlowRax in your area</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-slate-700">Tell us about your shop and our team will contact you.</p>
            <LinkButton href="/dealer" className="mt-5">
              Apply for dealership
            </LinkButton>
          </div>
        </article>
        <article className="flex flex-col items-start rounded-3xl bg-water-100 p-8 sm:flex-row sm:gap-6 lg:col-span-2">
          <BadgePercent size={34} className="mb-5 shrink-0 text-water-700" />
          <div>
            <h2 className="text-[26px] font-bold leading-tight text-slate-900">Upcoming offers</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-slate-700">See the offers running now and coming next.</p>
            <LinkButton href="/offers" variant="outline" className="mt-5">
              See all offers
            </LinkButton>
          </div>
        </article>
      </section>
    </>
  );
}
