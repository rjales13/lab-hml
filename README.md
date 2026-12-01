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

## CI build

GitHub Actions runs ESLint as a required check. Generated Prisma client files and
coverage reports are excluded from linting.

Authenticated routes are rendered on demand, so the CI build does not need
database access. GitHub Actions deliberately uses an empty `DATABASE_URL` and a
temporary Better Auth secret to verify this. Vercel must still provide the real
database and Better Auth environment variables for the deployed application.

To reproduce the CI build locally without connecting to a database:

```bash
DATABASE_URL='' BETTER_AUTH_URL='http://localhost:3000' \
  BETTER_AUTH_SECRET="$(openssl rand -hex 32)" npm run build:ci
```

## Browser tests

Playwright tests run in Chromium against a production build and an isolated,
temporary MongoDB replica set. They do not use the database or authentication
credentials from `.env`. The first run downloads MongoDB binaries and requires
internet access. Install the browser once, then run:

```bash
npx playwright install chromium
npm run test:e2e
```

Port 3100 must be available. The test server creates a temporary admin account
and data in the isolated database, then stops the server and database after the
run. CI installs Chromium and its Linux dependencies and retains traces and
screenshots from failed tests for seven days. Unit tests remain available via
`npm run test:run`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
