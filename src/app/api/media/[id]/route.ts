/** Serves a public photo stored in Firestore, with caching so it is rarely read twice. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9]{20}$/.test(id)) return new Response('Not found', { status: 404 });

  const res = await fetch(
    `https://firestore.googleapis.com/v1/projects/${process.env.FIREBASE_PROJECT_ID}/databases/(default)/documents/media/${id}?key=${process.env.FIREBASE_API_KEY}`,
    { cache: 'no-store' },
  ).catch(() => null);
  if (!res) return new Response('Unavailable', { status: 503 });
  if (res.status === 404) return new Response('Not found', { status: 404 });
  if (!res.ok) return new Response('Unavailable', { status: 503 });

  const { fields } = await res.json();
  return new Response(Buffer.from(fields?.data?.stringValue ?? '', 'base64'), {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800',
    },
  });
}
