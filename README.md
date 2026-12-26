# InterVue — AI interview practice

[Open InterVue](https://intervue-grow.vercel.app/)

InterVue is a web application for preparing for interviews. Its public landing page leads to account-based question practice, mock interview sessions, voice interview tools and progress review.

## Project structure

- **Frontend:** React, TypeScript, Vite, Tailwind CSS and shadcn/ui.
- **Navigation:** React Router with public landing and authentication routes, plus account-based dashboard routes.
- **Backend integration:** Supabase authentication and data services.
- **Deployment:** Vercel with a single-page application rewrite for direct navigation.

Camera and microphone features may require browser permissions. Grant these only when you are comfortable. Interview practice feedback is educational and does not guarantee a hiring outcome.

## Run locally

Use Node.js 20 or a compatible supported version.

```bash
npm ci
npm run dev
```

For a configured backend, use the intended project's browser-safe `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` values in a local environment file. Never put private service-role or administrative credentials in a browser bundle.

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The original InterVue favicon and social preview are maintained in `public/intervue-mark.svg` and `public/intervue-share.svg`. The generated PNG preview is 1200×630; it illustrates the brand, not actual session records or measured performance.
