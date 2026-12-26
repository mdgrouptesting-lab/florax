import { ArrowDownRight, ArrowRight, CreditCard, Handshake, MousePointerClick, Newspaper, ShieldCheck, Truck } from 'lucide-react';
import { ContourField } from '@/components/site/ContourField';
import { PipesGraphic } from '@/components/site/PipeGraphics';
import { PipeShowcase } from '@/components/site/PipeShowcase';
import { ProductGrid } from '@/components/site/ProductGrid';
import { LinkButton } from '@/components/ui';
import { about } from '@/content/site';

const TAGS = [
  ['Order online', 'bg-brand-500', 'border-brand-200 bg-brand-50/90'],
  ['Pay by UPI', 'bg-sky-500', 'border-sky-200 bg-sky-50/90'],
  ['Track every order', 'bg-teal-500', 'border-teal-200 bg-teal-50/90'],
  ['Dealers welcome', 'bg-amber-500', 'border-amber-200 bg-amber-50/90'],
];

const STEPS = [
  { icon: MousePointerClick, title: 'Choose your pipe', body: 'Pick the product, size and quantity you need.' },
  { icon: CreditCard, title: 'Pay by UPI', body: 'Scan the QR code, then send us the reference and screenshot.' },
  { icon: ShieldCheck, title: 'We verify', body: 'Our team checks the payment and confirms your order.' },
  { icon: Truck, title: 'We dispatch', body: 'Follow the status in your account until it is delivered.' },
];

const h2 = 'text-balance text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-[52px]';

export default function HomePage() {
  return (
    <div className="relative isolate -mt-[88px]">
      <div className="fixed inset-0 -z-10">
        <ContourField />
      </div>

      <section className="container grid items-center gap-14 pb-20 pt-32 lg:min-h-[100svh] lg:grid-cols-[1.1fr_1fr] lg:pt-28">
        <div>
          <h1 className="text-[52px] font-extrabold leading-[0.98] tracking-[-0.045em] text-slate-900 sm:text-[76px] xl:text-[88px]">
            Pipes that keep <span className="gradient-text">everything flowing.</span>
          </h1>
          <p className="mt-7 max-w-lg text-pretty text-[18px] leading-relaxed text-slate-700">
            Florax manufactures pipes and sells them direct. Choose a size, order online and follow it
            all the way to your site.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="/products" size="lg">
              Shop pipes
            </LinkButton>
            <LinkButton href="#how" size="lg" variant="outline">
              How it works <ArrowDownRight size={17} />
            </LinkButton>
          </div>
          <ul className="mt-9 flex max-w-lg flex-wrap gap-2.5">
            {TAGS.map(([label, dot, tone]) => (
              <li key={label} className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium text-slate-700 ${tone}`}>
                <span className={`h-2 w-2 rounded-full ${dot}`} />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <PipeShowcase />
      </section>

      <section id="how" className="container scroll-mt-24 py-16 sm:py-24">
        <div className="rounded-[2.5rem] border border-white bg-white/90 px-6 py-12 shadow-soft sm:px-12 sm:py-16">
          <h2 className={`${h2} max-w-2xl`}>Four steps, one straight line</h2>
          <ol className="mt-12 grid lg:mt-16 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0 lg:block lg:pb-0">
                <span
                  aria-hidden
                  className={`absolute left-8 top-0 h-full w-4 -translate-x-1/2 bg-gradient-to-r from-brand-300 via-brand-500 to-brand-800 lg:left-0 lg:top-8 lg:h-4 lg:w-full lg:-translate-y-1/2 lg:translate-x-0 lg:bg-gradient-to-b ${
                    i === STEPS.length - 1 ? 'max-lg:h-8 lg:rounded-r-full' : ''
                  }`}
                >
                  <span className="pipe-flow-y absolute inset-0 opacity-60 lg:hidden" />
                  <span className="pipe-flow absolute inset-0 hidden opacity-60 lg:block" />
                </span>
                <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full border-[5px] border-slate-300 bg-white text-brand-700 shadow-md">
                  <s.icon size={24} />
                </span>
                <div className="lg:mt-7 lg:pr-8">
                  <h3 className="text-[20px] font-bold tracking-tight text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container py-16 sm:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${h2} max-w-xl`}>Straight from the people who make them</h2>
          <LinkButton href="/products" variant="outline">
            See all products <ArrowRight size={16} />
          </LinkButton>
        </div>
        <ProductGrid limit={3} />
      </section>

      <section className="container grid gap-5 pb-24 pt-8 sm:pb-32 lg:grid-cols-3 lg:grid-rows-2">
        <article className="relative flex min-h-[440px] flex-col overflow-hidden rounded-[2.5rem] border border-white bg-white p-8 shadow-soft sm:p-11 lg:col-span-2 lg:row-span-2">
          <h2 className={`${h2} max-w-lg`}>We make pipes. We make buying them simple too.</h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate-600">{about.intro}</p>
          <LinkButton href="/about" variant="secondary" className="mt-7 self-start">
            About Florax
          </LinkButton>
          <div className="relative mt-8 h-64 sm:h-80 lg:absolute lg:-bottom-10 lg:right-0 lg:mt-0 lg:h-[330px] lg:w-[400px]">
            <PipesGraphic />
          </div>
        </article>
        <article className="flex flex-col justify-between gap-8 rounded-[2.5rem] bg-brand-800 p-8 text-white shadow-soft">
          <Handshake size={34} className="text-brand-300" />
          <div>
            <h2 className="text-balance text-[26px] font-bold leading-tight tracking-tight">Sell Florax in your area</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-brand-100">Tell us about your shop and our team will contact you.</p>
            <LinkButton href="/dealer" variant="outline" className="mt-5 border-transparent bg-white">
              Apply for dealership
            </LinkButton>
          </div>
        </article>
        <article className="flex flex-col justify-between gap-8 rounded-[2.5rem] border border-slate-300 bg-slate-200 p-8 shadow-soft">
          <Newspaper size={34} className="text-slate-600" />
          <div>
            <h2 className="text-balance text-[26px] font-bold leading-tight tracking-tight text-slate-900">See what we are working on</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-700">Photos, videos and news from our own team.</p>
            <LinkButton href="/feed" variant="secondary" className="mt-5">
              Open the feed
            </LinkButton>
          </div>
        </article>
      </section>
    </div>
  );
}
