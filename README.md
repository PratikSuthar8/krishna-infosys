# Krishna Infosys — static frontend

Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, Framer Motion and Lenis. No application backend, MongoDB, admin panel, authentication, API routes or server-side email.

## Development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run typecheck
npm run lint
```

Deploy the generated `out/` directory to static hosting; no Node.js server is required after the build. Configure the host to serve clean URLs (for example `/about` maps to `/about.html`) and `404.html`. Dependency installation and production build were not verified in the review environment; the offline package cache was incomplete. Build requires dependencies and access to Google Fonts (Next font compilation). Set public optional variables using `.env.example` before building. Configure HTTPS and security response headers on the hosting platform; Next.js runtime headers are not available with static export.

## Content

- `src/data/blog-posts.json`: bundled blog articles.
- `src/data/jobs.json`: bundled jobs and company details. Review job availability before publishing.
- `src/lib/contact.ts`: business contact details.

Changes to content require a rebuild and redeployment. Contact forms prepare an email draft; applications open an HR email draft and applicants attach CVs manually. Visitors must actually send email in their own email app. There is no storage of enquiries or applications. Optional external analytics/chat integrations are disabled unless public environment values are set. Review consent configuration before enabling them.

This copy contains only the bundled content from the uploaded archive, not live database records. Back up and export any live CMS/CRM/recruitment data before decommissioning the old backend. The original archive is unchanged.
