This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Environment Variables

Configure these public variables in `.env.local` to enable advertising:

```env
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-your-publisher-id
NEXT_PUBLIC_ADS_ENABLED=true
```

- `NEXT_PUBLIC_ADSENSE_CLIENT` sets the AdSense publisher client ID. AdSense scripts load only after a visitor accepts the consent banner and this variable is configured.
- `NEXT_PUBLIC_ADS_ENABLED` controls the advertising disclosure in the footer. Set it to `true` to display the disclosure.

## IndexNow

Generate a 32-character or longer alphanumeric key. Store it in `INDEXNOW_KEY` in
your hosting environment and local `.env.local` file:

```env
INDEXNOW_KEY=replace-with-your-generated-key
```

Create `public/<INDEXNOW_KEY>.txt` containing only the key itself. Do not commit
the key or verification file. The repository `.gitignore` ignores locally
generated verification files.

Submit URLs from the sitemap:

```bash
node scripts/indexnow.mjs --sitemap
node scripts/indexnow.mjs --sitemap --dry-run
```

Submit explicit URLs:

```bash
node scripts/indexnow.mjs https://www.socialsecurityguidecalc.com/social-security-2027-numbers
```

Submit pages with updates in the last seven days:

```bash
npm run indexnow:changed
node scripts/indexnow.mjs --changed --days 7 --dry-run
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
