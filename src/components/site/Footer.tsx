import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LinkButton } from '@/components/ui';
import { nav, site } from '@/content/site';

const heading = 'text-[13px] font-semibold text-slate-500';
const link = 'transition hover:text-brand-700';

/** Light footer hanging from a pipeline, closed by an oversized wordmark. */
export function Footer() {
  const contact = [
    site.phone && { text: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, '')}` },
    site.email && { text: site.email, href: `mailto:${site.email}` },
  ].filter((c) => !!c);

  return (
    <footer className="relative overflow-hidden bg-slate-100 text-slate-700">
      <div aria-hidden className="relative h-9 bg-gradient-to-b from-brand-300 via-brand-600 to-brand-900">
        <div className="pipe-flow absolute inset-0 opacity-50" />
        <div className="absolute -inset-y-1 inset-x-0 flex justify-around">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-11 w-6 rounded bg-gradient-to-b from-white via-slate-300 to-slate-600 shadow-md max-sm:[&:nth-child(n+3)]:hidden" />
          ))}
        </div>
      </div>

      <div className="container pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <h2 className="max-w-md text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-900 sm:text-[44px]">
              Have a job that needs pipes?
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton href="/products">Shop pipes</LinkButton>
              <LinkButton href="/dealer" variant="outline">
                Become a dealer
              </LinkButton>
            </div>
          </div>

          <div>
            <h3 className={heading}>Explore</h3>
            <ul className="mt-4 space-y-3 text-[17px] font-semibold text-slate-900">
              {nav.slice(1).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`group inline-flex items-center gap-1.5 ${link}`}>
                    {l.label}
                    <ArrowUpRight size={15} className="text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>{contact.length || site.address ? 'Talk to us' : 'Your account'}</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              {contact.map((c) => (
                <li key={c.text}>
                  <a href={c.href} className={`break-all font-semibold text-slate-900 ${link}`}>
                    {c.text}
                  </a>
                </li>
              ))}
              {site.address && <li className="max-w-xs leading-relaxed">{site.address}</li>}
              <li>
                <Link href="/dashboard" className={`font-semibold text-slate-900 ${link}`}>
                  My orders
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 border-t border-slate-300 pt-5 text-[13px] text-slate-600">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
          {site.gstin && ` GSTIN ${site.gstin}`}
        </p>
      </div>

      <p
        aria-hidden
        className="-mb-[0.2em] mt-4 select-none bg-gradient-to-b from-brand-500 to-brand-200 bg-clip-text text-center text-[27vw] font-extrabold leading-[0.95] tracking-[-0.07em] text-transparent"
      >
        florax
      </p>
    </footer>
  );
}
