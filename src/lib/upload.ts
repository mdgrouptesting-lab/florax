'use client';

import { addDoc, collection, deleteDoc, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

/**
 * Photos are stored in Firestore, whose documents hold at most 1 MB, so each
 * one is resized and compressed in the browser first.
 *
 * public: products, offers and payment QR. Admins write, anyone reads via /api/media/<id>.
 * proof:  payment screenshots. Only the customer who sent it and admins can read it.
 */
export type UploadKind = 'public' | 'proof';

const MAX_BASE64 = 600_000;

export async function compressImage(file: File): Promise<{ data: string; preview: string }> {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('This file could not be read. Please use a JPG or PNG photo.');
  });
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;
  let side = 1600;
  let quality = 0.82;

  for (;;) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    context.fillStyle = '#fff'; // JPEG has no transparency
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const preview = canvas.toDataURL('image/jpeg', quality);
    const data = preview.slice(preview.indexOf(',') + 1);
    if (data.length <= MAX_BASE64) {
      bitmap.close();
      return { data, preview };
    }
    if (quality > 0.6) quality -= 0.1;
    else side *= 0.8;
  }
}

/** Saves a photo. Returns its URL (public) or its document id (proof), plus a preview. */
export async function uploadPhoto(file: File, kind: UploadKind) {
  const user = auth.currentUser;
  if (!user) throw new Error('You must be signed in to upload.');

  const { data, preview } = await compressImage(file);
  const photo = { data, type: 'image/jpeg', createdAt: serverTimestamp() };
  try {
    if (kind === 'proof') {
      const ref = await addDoc(collection(db, 'paymentProofs'), { ...photo, userId: user.uid });
      return { value: ref.id, preview };
    }
    const ref = await addDoc(collection(db, 'media'), photo);
    return { value: `/api/media/${ref.id}`, preview };
  } catch {
    throw new Error('Could not upload the photo. Please try again.');
  }
}

/** Reads a payment screenshot as a data URL. */
export async function fetchProof(id: string): Promise<string | null> {
  const snap = await getDoc(doc(db, 'paymentProofs', id));
  return snap.exists() ? `data:image/jpeg;base64,${snap.data().data}` : null;
}

/** Best effort: removes the stored photo behind a /api/media URL. */
export async function deletePhoto(url: string) {
  const id = url.match(/^\/api\/media\/(\w+)$/)?.[1];
  if (id) await deleteDoc(doc(db, 'media', id)).catch(() => undefined);
}
