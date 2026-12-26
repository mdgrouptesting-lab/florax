import { NextResponse } from 'next/server';
import { cloudinary } from '@/lib/cloudinary';

export const runtime = 'nodejs';

const FOLDERS = {
  'payment-proof': 'florax/payment-proofs',
  'product-image': 'florax/products',
  'feed-media': 'florax/feed',
  'payment-qr': 'florax/payment-qr',
} as const;

type UploadKind = keyof typeof FOLDERS;

/** The only kind a customer may upload; everything else needs an admin. */
const CUSTOMER_KIND: UploadKind = 'payment-proof';

/**
 * Reads the caller's own users/<uid> document using the caller's own ID token.
 * Firestore verifies the token's signature and expiry, and the security rules
 * only allow a user to read their own document, so a forged token or uid gets
 * nothing back. This avoids keeping a Firebase service-account key on the server.
 */
async function readCaller(idToken: string) {
  let uid = '';
  try {
    const payload = JSON.parse(Buffer.from(idToken.split('.')[1] ?? '', 'base64url').toString());
    uid = String(payload.sub ?? '');
  } catch {
    return null;
  }
  if (!/^[A-Za-z0-9]{1,128}$/.test(uid)) return null;

  const res = await fetch(
    `https://firestore.googleapis.com/v1/projects/${process.env.FIREBASE_PROJECT_ID}/databases/(default)/documents/users/${uid}`,
    { headers: { Authorization: `Bearer ${idToken}` }, cache: 'no-store' },
  );
  if (!res.ok) return null;
  const { fields } = await res.json();
  return {
    isAdmin: fields?.role?.stringValue === 'admin',
    blocked: fields?.blocked?.booleanValue === true,
  };
}

export async function POST(request: Request) {
  const header = request.headers.get('authorization') ?? '';
  const idToken = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!idToken) return NextResponse.json({ error: 'Please sign in first.' }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { kind?: string } | null;
  const kind = body?.kind;
  if (!kind || !Object.hasOwn(FOLDERS, kind)) {
    return NextResponse.json({ error: 'Unknown upload kind.' }, { status: 400 });
  }

  try {
    const caller = await readCaller(idToken);
    if (!caller || caller.blocked) {
      return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
    }
    if (kind !== CUSTOMER_KIND && !caller.isAdmin) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }

    const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
      return NextResponse.json({ error: 'File uploads are not set up yet.' }, { status: 503 });
    }

    const timestamp = Math.round(Date.now() / 1000);
    const folder = FOLDERS[kind as UploadKind];
    return NextResponse.json({
      signature: cloudinary.utils.api_sign_request({ timestamp, folder }, CLOUDINARY_API_SECRET),
      timestamp,
      folder,
      apiKey: CLOUDINARY_API_KEY,
      cloudName: CLOUDINARY_CLOUD_NAME,
    });
  } catch {
    return NextResponse.json({ error: 'Could not prepare the upload.' }, { status: 500 });
  }
}
