import { absoluteSiteUrl, getIndexableRoutes } from "@/lib/public-routes";

export const prerender = true;

export function GET() {
  const routes = getIndexableRoutes();
  const normalizeLastmod = (value?: string) => {
    if (!value) return "";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.valueOf())) return "";
    return parsed.toISOString().slice(0, 10);
  };

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((route) => {
      const normalizedLastmod = normalizeLastmod(route.source?.lastUpdated);
      const lastmod = normalizedLastmod ? `<lastmod>${normalizedLastmod}</lastmod>` : "";
      return `  <url><loc>${absoluteSiteUrl(route.path)}</loc>${lastmod}</url>`;
    })
    .join("\n")}\n</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
