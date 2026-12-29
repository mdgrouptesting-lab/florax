import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';

export function Logo() {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
      <Image src="/brand/logo.png" width={1154} height={377} alt={site.legalName} priority sizes="150px" className="h-10 w-auto" />
    </Link>
  );
}
