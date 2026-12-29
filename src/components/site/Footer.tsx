import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { nav, site } from '@/content/site';
import { EnquiryButton } from './EnquiryButton';

const link = 'transition hover:text-white hover:underline';

/** Blue footer under a green wave, like the band at the bottom of the company poster. */
export function Footer() {
  const contact = [
    site.phone && { text: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, '')}` },
    site.email && { text: site.email, href: `mailto:${site.email}` },
  ].filter((c) => !!c);

  return (
    <footer className="relative bg-white text-brand-100">
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-14 w-full sm:h-24">
        <path d="M0 50C320 -20 620 10 900 55S1300 90 1440 30V120H0Z" fill="#4aa329" />
        <path d="M0 74C340 0 640 36 920 78S1310 108 1440 56V120H0Z" fill="#0f5cba" />
        <path d="M0 96C360 34 660 62 940 98S1320 118 1440 82V121H0Z" fill="#0e2f60" />
      </svg>
      <div className="-mt-px bg-brand-900">
        <div className="container grid gap-12 pb-10 pt-8 md:grid-cols-[1.6fr_1fr_1.2fr]">
          <div>
            <span className="inline-block rounded-2xl bg-white px-5 py-3.5">
              <Image src="/brand/logo.png" width={1154} height={377} alt={site.legalName} sizes="220px" className="h-16 w-auto" />
            </span>
            <p className="mt-5 max-w-xs text-[20px] font-semibold leading-snug text-white">Better flow, greener tomorrow</p>
            <EnquiryButton variant="outline" className="mt-5 border-transparent bg-white">
              Book a consultation
            </EnquiryButton>
          </div>
          <div>
            <h2 className="text-[16px] font-bold text-white">Explore</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              {[...nav.slice(1), { label: 'My orders', href: '/dashboard' }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[16px] font-bold text-white">{site.legalName}</h2>
            <p className="mt-4 flex gap-2.5 text-[15px] leading-relaxed">
              <MapPin size={18} className="mt-1 shrink-0 text-leaf-400" />
              {site.address}
            </p>
            {contact.map((c) => (
              <a key={c.text} href={c.href} className={`mt-3 block break-all text-[15px] ${link}`}>
                {c.text}
              </a>
            ))}
          </div>
        </div>
        {/* Room on the right for the floating contact buttons */}
        <div className="container border-t border-white/15 pb-24 pt-5 text-[13px] sm:pb-8 sm:pr-72">
          © {new Date().getFullYear()} {site.legalName} CIN {site.cin}
          {site.gstin && ` GSTIN ${site.gstin}`}
        </div>
      </div>
    </footer>
  );
}
