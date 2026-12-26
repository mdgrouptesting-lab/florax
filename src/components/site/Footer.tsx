import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { nav, site } from '@/content/site';
import { Logo } from './Logo';

const heading = 'text-[11px] font-bold uppercase tracking-[0.18em] text-brand-400';

export function Footer() {
  const contact = [
    site.phone && { icon: Phone, text: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, '')}` },
    site.email && { icon: Mail, text: site.email, href: `mailto:${site.email}` },
    site.address && { icon: MapPin, text: site.address, href: undefined },
  ].filter((c) => !!c);

  return (
    <footer className="border-t border-slate-800 bg-ink-950 text-slate-400">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed">{site.description}</p>
          </div>
          <div>
            <h3 className={heading}>Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.slice(1).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-[13.5px] transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>{contact.length ? 'Contact' : 'Account'}</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {contact.map((c) => (
                <li key={c.text} className="flex gap-2.5">
                  <c.icon size={16} className="mt-0.5 shrink-0 text-brand-400" />
                  {c.href ? (
                    <a href={c.href} className="break-all transition hover:text-white">
                      {c.text}
                    </a>
                  ) : (
                    <span>{c.text}</span>
                  )}
                </li>
              ))}
              <li>
                <Link href="/dashboard" className="link-underline transition hover:text-white">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
          {site.gstin && ` GSTIN ${site.gstin}`}
        </p>
      </div>
    </footer>
  );
}
