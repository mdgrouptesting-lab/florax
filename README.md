# Florax

Website for Florax, a pipe manufacturer. Next.js 15 (App Router), TypeScript, Tailwind CSS,
Firebase (project `florax-pipes`) and Cloudinary for uploads.

## Pages

| Route | What it does |
| --- | --- |
| `/`, `/about` | Home and company information |
| `/products`, `/checkout/[productId]` | Catalogue and purchase with UPI or bank transfer proof |
| `/dealer` | Dealer application form |
| `/feed` | Photos, videos and updates |
| `/dashboard` | Customer's orders and status |
| `/admin` | Orders, products, dealers, feed uploads, payment settings |

## Run

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

## Setup checklist

1. Firebase console → Authentication → enable **Email/Password**.
2. Fill in the `CLOUDINARY_*` values. Every upload (payment proof, products, feed, QR) needs them.
3. Register your admin account at `/register`, then set `role` to `admin` on its `users/<uid>`
   document in the Firestore console.
4. In `/admin`, save the payment settings and add products.
5. Put the real phone, email, address and GSTIN in `src/content/site.ts`. Blank ones stay hidden.

Deploy rules and indexes after changing them:

```bash
npx firebase deploy --only firestore
```

`firestore.rules` checks every order against the live product price, so a customer cannot change
the amount. Uploads are signed by `/api/cloudinary/sign`, which lets customers upload payment
proofs only.
