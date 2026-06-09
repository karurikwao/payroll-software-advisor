# Payroll Software Advisor

Payroll Software Advisor is a mini advisor app for small businesses comparing payroll software, HR suites, contractor payment tools, and PEO-style support. It was generated from the reusable Astro advisor-site template and keeps the production runtime pieces: lead capture, authenticated admin dashboard, CSV export, password reset email support, and database-backed ad placement controls.

## Run Locally

```bash
npm install
npm run check
npm run build
npm run start
```

The runtime serves `dist/` and API/admin routes from `server.mjs`.

## Core Routes

- `/`
- `/tools/payroll-software-savings-calculator/`
- `/tools/payroll-provider-cost-comparison/`
- `/tools/per-employee-payroll-cost-calculator/`
- `/questions/`
- `/compare/`
- `/payroll-software/`
- `/providers/`
- `/guides/`
- `/advisor-report/`
- `/admin/leads/`
- `/api/health`

## Required Production Environment

```text
DATABASE_URL=postgres://...
ADMIN_TOKEN=<long random token>
ADMIN_EMAIL=admin@example.com
ADMIN_INITIAL_PASSWORD=<temporary first password>
APP_BASE_URL=https://payrollsoftwareadvisor.com
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL="Payroll Software Advisor <onboarding@resend.dev>"
COOKIE_SECURE=true
```

Do not commit secrets. The Resend API key belongs in Coolify environment variables, not in source control.

## Deployment

Use the included `Dockerfile` in Coolify. Attach a PostgreSQL resource, set the environment variables above, deploy, then verify:

- `/api/health`
- `/admin/leads/`
- a test lead submission
- CSV export after login
- `/robots.txt`
- `/sitemap.xml`

## SEO

SEO settings live in `src/content/settings/seo.json`. Submit the generated sitemap through Search Console and Bing Webmaster Tools after the final production domain is connected. IndexNow is available with:

```bash
npm run submit:indexnow
```
