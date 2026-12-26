'use client';

import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Newspaper, Send, Trash2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import { watchFeed } from '@/lib/queries';
import { deletePhoto } from '@/lib/upload';
import { youtubeId } from '@/lib/youtube';
import type { FeedPost } from '@/lib/types';
import { FeedMedia } from '@/components/site/FeedList';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, EmptyState, Field, Input, Skeleton, Textarea } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';
import { formatDate } from '@/lib/utils';

export default function AdminFeedPage() {
  const toast = useToast();
  const [posts, setPosts] = useState<FeedPost[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [caption, setCaption] = useState('');
  const [photo, setPhoto] = useState('');
  const [video, setVideo] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => watchFeed(setPosts, () => setFailed(true)), []);

  async function publish(e: React.FormEvent) {
    e.preventDefault();
    const videoId = youtubeId(video);
    if (video.trim() && !videoId) return toast('That is not a YouTube video link.', 'error');
    if (!caption.trim() && !photo && !videoId) return toast('Add a caption, photo or video first.', 'error');
    const media: Pick<FeedPost, 'mediaUrl' | 'mediaType'> = photo
      ? { mediaUrl: photo, mediaType: 'image' }
      : { mediaUrl: videoId ?? '', mediaType: videoId ? 'youtube' : 'none' };
    setBusy(true);
    try {
      await addDoc(collection(db, 'feed'), { caption: caption.trim(), ...media, createdAt: serverTimestamp() });
      setCaption('');
      setPhoto('');
      setVideo('');
      toast('Posted to the feed.', 'success');
    } catch {
      toast('Could not publish the post.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function remove(p: FeedPost) {
    if (!window.confirm('Delete this post? This cannot be undone.')) return;
    try {
      await deleteDoc(doc(db, 'feed', p.id));
      void deletePhoto(p.mediaUrl);
    } catch {
      toast('Could not delete the post.', 'error');
    }
  }

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[420px_1fr]">
      <form onSubmit={publish} className="surface space-y-5 p-6">
        <h2 className="text-lg font-bold text-slate-900">New post</h2>
        {!video && (
          <FileUpload kind="public" label="Photo" value={photo} onUploaded={setPhoto} onClear={() => setPhoto('')} />
        )}
        {!photo && (
          <Field label="Or a YouTube video link" hint="Upload the video to YouTube, then paste its link here.">
            <Input value={video} onChange={(e) => setVideo(e.target.value)} placeholder="https://youtu.be/…" />
          </Field>
        )}
        <Field label="Caption">
          <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={2000} />
        </Field>
        <Button type="submit" loading={busy}>
          {!busy && <Send size={15} />} Publish
        </Button>
      </form>

      {failed ? (
        <EmptyState title="The feed could not be loaded" />
      ) : !posts ? (
        <Skeleton className="h-60" />
      ) : posts.length === 0 ? (
        <EmptyState icon={<Newspaper size={22} />} title="No posts yet" description="Published posts appear here and on the Feed page." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {posts.map((p) => (
            <article key={p.id} className="surface overflow-hidden">
              <FeedMedia post={p} />
              <div className="p-4">
                <p className="whitespace-pre-line text-[14px] text-slate-700">{p.caption}</p>
                <div className="mt-2 flex items-center justify-between text-[12px] text-slate-500">
                  {formatDate(p.createdAt)}
                  <Button variant="ghost" size="sm" onClick={() => remove(p)} aria-label="Delete post">
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
