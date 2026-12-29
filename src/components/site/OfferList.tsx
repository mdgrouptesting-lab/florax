'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { BadgePercent, CalendarClock } from 'lucide-react';
import { isExpired, watchLiveOffers } from '@/lib/queries';
import type { Offer } from '@/lib/types';
import { EmptyState, Skeleton } from '@/components/ui';
import { formatDate } from '@/lib/utils';
import { EnquiryButton } from './EnquiryButton';

export function OfferMedia({ offer }: { offer: Offer }) {
  if (offer.mediaType === 'youtube') {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(offer.mediaUrl)}`}
        title={offer.title}
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full border-0 bg-ink-950"
      />
    );
  }
  if (offer.mediaType === 'image') {
    return (
      <div className="relative aspect-[4/3] bg-slate-100">
        <Image src={offer.mediaUrl} alt={offer.title} fill sizes="(max-width: 640px) 100vw, 600px" className="object-cover" />
      </div>
    );
  }
  return null;
}

export function OfferEnds({ offer }: { offer: Offer }) {
  if (!offer.validUntil) return null;
  return (
    <p className="flex items-center gap-1.5 text-[14px] font-semibold text-brand-700">
      <CalendarClock size={16} /> {isExpired(offer) ? 'Ended' : 'Ends'} {formatDate(new Date(`${offer.validUntil}T00:00`).getTime())}
    </p>
  );
}

export function OfferList() {
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => watchLiveOffers(setOffers, () => setFailed(true)), []);

  if (failed || offers?.length === 0) {
    return (
      <EmptyState
        icon={<BadgePercent size={22} />}
        title={failed ? 'Offers could not be loaded' : 'No offers right now'}
        description={failed ? 'Please check your connection and refresh.' : 'New offers from FlowRax will appear here.'}
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {offers
        ? offers.map((o) => (
            <article key={o.id} className="surface flex flex-col overflow-hidden">
              <OfferMedia offer={o} />
              <div className="flex flex-1 flex-col items-start p-6">
                {o.mediaType === 'none' && <BadgePercent size={34} strokeWidth={1.7} className="mb-4 text-brand-600" />}
                <h2 className="text-[21px] font-bold leading-tight text-slate-900">{o.title}</h2>
                <p className="mb-5 mt-2 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-slate-600">{o.details}</p>
                <OfferEnds offer={o} />
                <EnquiryButton className="mt-4" message={`I am interested in this offer: ${o.title}.`}>
                  Ask about this offer
                </EnquiryButton>
              </div>
            </article>
          ))
        : [0, 1, 2].map((i) => <Skeleton key={i} className="h-72" />)}
    </div>
  );
}
