'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, ImageIcon, Loader2, X } from 'lucide-react';
import { uploadPhoto, type UploadKind } from '@/lib/upload';
import { useToast } from '@/components/providers/ToastProvider';
import { cn } from '@/lib/utils';

export function FileUpload({
  kind,
  label,
  value,
  onUploaded,
  onClear,
  className,
}: {
  kind: UploadKind;
  label: string;
  value: string;
  onUploaded: (value: string) => void;
  onClear: () => void;
  className?: string;
}) {
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState('');
  const [dragging, setDragging] = useState(false);

  async function handleFile(file?: File) {
    if (!file || busy) return;
    if (!file.type.startsWith('image/')) return toast('Please choose a photo (JPG or PNG).', 'error');
    if (file.size > 25 * 1024 * 1024) return toast('This photo is over 25 MB.', 'error');
    setBusy(true);
    try {
      const result = await uploadPhoto(file, kind);
      setPreview(result.preview);
      onUploaded(result.value);
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Upload failed.', 'error');
    } finally {
      setBusy(false);
    }
  }

  const shown = preview || (kind === 'public' ? value : '');

  return (
    <div className={className}>
      <span className="mb-1.5 block text-[13px] font-medium text-slate-700">{label}</span>

      {value ? (
        <div className="flex items-center gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-3">
          {shown && (
            <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-white">
              <Image src={shown} alt="" fill sizes="112px" className="object-contain" />
            </span>
          )}
          <p className="flex flex-1 items-center gap-1.5 text-[13.5px] font-semibold text-brand-800">
            <CheckCircle2 size={15} /> Photo added
          </p>
          <button
            type="button"
            onClick={() => {
              setPreview('');
              onClear();
            }}
            aria-label="Remove photo"
            className="rounded-full p-2 text-brand-800 transition hover:bg-brand-100"
          >
            <X size={17} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files[0]);
          }}
          className={cn(
            'flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-5 py-8 text-center transition',
            dragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300 bg-slate-50 hover:border-brand-400 hover:bg-brand-50',
          )}
        >
          {busy ? (
            <Loader2 size={24} className="animate-spin text-brand-600" />
          ) : (
            <ImageIcon size={24} className="text-brand-600" />
          )}
          <span className="text-[14px] font-semibold text-slate-800">{busy ? 'Uploading…' : 'Choose a photo or drop it here'}</span>
          <span className="text-[12.5px] text-slate-500">JPG or PNG. Large photos are made smaller for you.</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </div>
  );
}
