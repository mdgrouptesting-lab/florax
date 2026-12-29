'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Newspaper } from 'lucide-react';
import { watchFeed } from '@/lib/queries';
import type { FeedPost } from '@/lib/types';
import { EmptyState, Skeleton } from '@/components/ui';
import { formatDate } from '@/lib/utils';

export function FeedMedia({ post }: { post: FeedPost }) {
  if (post.mediaType === 'youtube') {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(post.mediaUrl)}`}
        title={post.caption.slice(0, 120) || 'FlowRax video'}
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full border-0 bg-ink-950"
      />
    );
  }
  if (post.mediaType === 'image') {
    return (
      <div className="relative aspect-[4/3] bg-slate-100">
        <Image
          src={post.mediaUrl}
          alt={post.caption.slice(0, 120) || 'FlowRax update'}
          fill
          sizes="(max-width: 640px) 100vw, 600px"
          className="object-cover"
        />
      </div>
    );
  }
  return null;
}

export function FeedList() {
  const [posts, setPosts] = useState<FeedPost[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => watchFeed(setPosts, () => setFailed(true)), []);

  if (failed || posts?.length === 0) {
    return (
      <EmptyState
        icon={<Newspaper size={22} />}
        title={failed ? 'The feed could not be loaded' : 'No updates yet'}
        description={
          failed ? 'Please check your connection and refresh.' : 'New posts from FlowRax will appear here.'
        }
      />
    );
  }

  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {posts
        ? posts.map((p) => (
            <article key={p.id} className="surface mb-6 break-inside-avoid overflow-hidden">
              <FeedMedia post={p} />
              <div className="p-5">
                {p.caption && (
                  <p className="whitespace-pre-line text-[14.5px] leading-relaxed text-slate-700">{p.caption}</p>
                )}
                <p className="mt-2 text-[12px] text-slate-500">{formatDate(p.createdAt)}</p>
              </div>
            </article>
          ))
        : [0, 1, 2].map((i) => <Skeleton key={i} className="mb-6 h-72" />)}
    </div>
  );
}
