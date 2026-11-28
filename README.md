# HematiteLabs Portfolio v2.0

A refined, performance-conscious rebuild **based on your supplied legacy portfolio**. This is a full Next.js 15 App Router project, not the unrelated earlier showcase design.

## What changed
- Same legacy sections: Hero, work by Client/Studio category, contact, footer, and edit dashboard.
- Gunmetal, mauve, and copper palette with CSS-transformed metallic ore / faceted SVG around your logo. **No WebGL, canvas loop, scroll-driven re-render or 3D library.** Motion slows down on small screens and respects reduced-motion preferences.
- Brand and copy default to `HematiteLabs`. Social cards: GitHub, Instagram, Facebook, X and `hematitelabs@outlook.com`. Social URLs, hero headings, CTA text, contact text, footer and logo URL editable via the dashboard.
- Secure admin access via Clerk **verified-email allowlist** (`ADMIN_EMAIL`), no custom admin password, server-side checks on all admin API routes.
- Logo may be changed from the admin with a direct HTTPS image URL. If Vercel Blob is connected, you can also upload an image via the admin without storing base64 in PostgreSQL.

## Deploy with GitHub + Vercel (no terminal needed)
1. Upload the **contents** of this ZIP to a GitHub repository (do not upload the ZIP as a single repository file).
2. Import the repository into Vercel. Framework: Next.js. Root Directory: repository root. Build Command: use package script `npm run vercel-build` or leave default if Vercel reads `npm run build`.
3. Create a fresh Neon PostgreSQL database (or use an existing compatible PostgreSQL database). Add the pooled connection string to `DATABASE_URL` and the non-pooled string to `DIRECT_URL` in Vercel.
4. Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, and `ADMIN_EMAIL`. **Use the actual verified Clerk account email** for `ADMIN_EMAIL` — the support inbox is *not* an admin account automatically.
5. Set `NEXT_PUBLIC_SITE_URL` to your live URL. Optional for uploads: connect Vercel Blob and ensure `BLOB_READ_WRITE_TOKEN` is attached to the Production environment.
6. Deploy. The build runs `prisma generate`, `prisma migrate deploy`, and `next build`. The new portfolio tables are mapped to `HematitePortfolioContent` and `HematitePortfolioProject` to avoid overwriting older showcase data. Existing records from older schemas are **not automatically imported**. Back up existing data first.
7. Open `/sign-in` and then `/admin`. Only the verified email matching `ADMIN_EMAIL` has write permissions. Other Clerk users are blocked.

The image file referenced by the legacy text dump was unavailable as binary, so a new **editable SVG placeholder** is included at `/hematite-mark.svg`. Change it in Admin → Site content → Brand logo URL or upload when Blob is connected.

## Notes
- Start by adding projects from `/admin`: name, URL, summary, category and image URL. All changes save to PostgreSQL.
- No files under README are required at runtime; keep `prisma/migrations/`.
- `NEXT_PUBLIC_SITE_URL` is optional for the public UI but recommended for domain consistency.
- This ZIP deliberately excludes `.env` secrets, generated `.next`, and `node_modules`.
- npm installation/build depends on your Vercel deployment. Do not interpret static checks as a production build.
