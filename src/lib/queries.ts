'use client';

import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  where,
  type DocumentData,
  type FirestoreError,
  type Query,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import type { Booking, DealerApplication, Offer, Order, PaymentSettings, Product, TeamMember } from '@/lib/types';

/** Firestore Timestamp | number | undefined -> epoch millis */
export function toMillis(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number') return value;
  const ts = value as { toMillis?: () => number };
  return typeof ts.toMillis === 'function' ? ts.toMillis() : 0;
}

function mapDoc<T>(id: string, data: DocumentData): T {
  return { id, ...data, createdAt: toMillis(data.createdAt) } as T;
}

/**
 * Live list. `onError` lets a page show "could not load" instead of a skeleton
 * that never ends.
 */
function watchList<T>(
  build: () => Query<DocumentData>,
  cb: (list: T[]) => void,
  onError?: () => void,
) {
  if (!isFirebaseConfigured) {
    cb([]);
    return () => undefined;
  }
  return onSnapshot(
    build(),
    (snap) => cb(snap.docs.map((d) => mapDoc<T>(d.id, d.data({ serverTimestamps: 'estimate' })))),
    (err: FirestoreError) => {
      if (err.code !== 'permission-denied') console.warn('Firestore listener:', err.code);
      onError?.();
    },
  );
}

export const watchPublishedProducts = (cb: (l: Product[]) => void, onError?: () => void) =>
  watchList<Product>(
    () =>
      query(collection(db, 'products'), where('published', '==', true), orderBy('createdAt', 'desc')),
    cb,
    onError,
  );

export const watchAllProducts = (cb: (l: Product[]) => void, onError?: () => void) =>
  watchList<Product>(() => query(collection(db, 'products'), orderBy('createdAt', 'desc')), cb, onError);

export async function fetchProduct(id: string): Promise<Product | null> {
  if (!isFirebaseConfigured) return null;
  try {
    const snap = await getDoc(doc(db, 'products', id));
    return snap.exists() ? mapDoc<Product>(snap.id, snap.data()) : null;
  } catch (err) {
    // Rules refuse unpublished and unknown products alike: treat as not found.
    if ((err as FirestoreError).code === 'permission-denied') return null;
    throw err;
  }
}

export const watchMyOrders = (uid: string, cb: (l: Order[]) => void, onError?: () => void) =>
  watchList<Order>(
    () => query(collection(db, 'orders'), where('userId', '==', uid)),
    (list) => cb(list.sort((a, b) => b.createdAt - a.createdAt)),
    onError,
  );

export const watchAllOrders = (cb: (l: Order[]) => void, onError?: () => void) =>
  watchList<Order>(() => query(collection(db, 'orders'), orderBy('createdAt', 'desc')), cb, onError);

export const watchDealers = (cb: (l: DealerApplication[]) => void, onError?: () => void) =>
  watchList<DealerApplication>(
    () => query(collection(db, 'dealerApplications'), orderBy('createdAt', 'desc')),
    cb,
    onError,
  );

export const watchBookings = (cb: (l: Booking[]) => void, onError?: () => void) =>
  watchList<Booking>(() => query(collection(db, 'bookings'), orderBy('createdAt', 'desc')), cb, onError);

/** WhatsApp number in international digits, or '' until an admin saves one. */
export async function fetchWhatsApp(): Promise<string> {
  if (!isFirebaseConfigured) return '';
  const snap = await getDoc(doc(db, 'settings', 'contact'));
  return (snap.data()?.whatsapp as string | undefined) ?? '';
}

/** True once the offer's last day is over, in the visitor's own time zone. */
export const isExpired = (o: Offer) => !!o.validUntil && o.validUntil < new Date().toLocaleDateString('en-CA');

export const watchLiveOffers = (cb: (l: Offer[]) => void, onError?: () => void) =>
  watchList<Offer>(
    () => query(collection(db, 'offers'), where('published', '==', true)),
    (list) => cb(list.filter((o) => !isExpired(o)).sort((a, b) => b.createdAt - a.createdAt)),
    onError,
  );

export const watchAllOffers = (cb: (l: Offer[]) => void, onError?: () => void) =>
  watchList<Offer>(() => query(collection(db, 'offers'), orderBy('createdAt', 'desc')), cb, onError);

export const watchPublishedTeam = (cb: (l: TeamMember[]) => void, onError?: () => void) =>
  watchList<TeamMember>(
    () => query(collection(db, 'team'), where('published', '==', true)),
    (list) => cb(list.sort((a, b) => a.order - b.order)),
    onError,
  );

export const watchAllTeam = (cb: (l: TeamMember[]) => void, onError?: () => void) =>
  watchList<TeamMember>(() => query(collection(db, 'team'), orderBy('order')), cb, onError);

export const DEFAULT_PAYMENT_SETTINGS: PaymentSettings = {
  upiId: '',
  accountName: 'FlowRax',
  qrImageUrl: '',
  bankName: '',
  accountNumber: '',
  ifsc: '',
  instructions:
    'Scan the QR code with any UPI app and pay the exact order amount. Then enter the UTR / reference number and upload the payment screenshot below.',
};

export async function fetchPaymentSettings(): Promise<PaymentSettings> {
  if (!isFirebaseConfigured) return DEFAULT_PAYMENT_SETTINGS;
  const snap = await getDoc(doc(db, 'settings', 'payment'));
  return { ...DEFAULT_PAYMENT_SETTINGS, ...(snap.data() as Partial<PaymentSettings> | undefined) };
}
