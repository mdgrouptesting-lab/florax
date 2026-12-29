import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ContourField } from './ContourField';

export interface Crumb {
  label: string;
  href?: string;
}

/** Light page heading over the contour background. It runs up behind the floating header. */
export function PageHero({ title, subtitle, crumbs = [] }: { title: string; subtitle?: string; crumbs?: Crumb[] }) {
  return (
    <section className="relative isolate -mt-[88px] overflow-hidden rounded-b-[2.5rem] border-b border-slate-200 pt-[88px]">
      <div className="absolute inset-0 -z-10">
        <ContourField />
      </div>
      <div className="container py-14 text-center sm:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white/85 px-4 py-1.5 text-[12.5px] font-medium text-slate-600 shadow-sm">
            <li>
              <Link href="/" className="transition hover:text-brand-700">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight size={13} className="text-slate-400" />
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-brand-700">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-brand-700">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-slate-700">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
