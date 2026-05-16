import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { listings, categories } from "@/lib/data";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0" },
          { path: "/browse" },
          { path: "/dashboard" },
          ...categories.map((c) => ({ path: `/browse?category=${c.slug}` })),
          ...listings.map((l) => ({ path: `/listing/${l.id}` })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((e) => `  <url><loc>${BASE_URL}${e.path}</loc></url>`).join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
