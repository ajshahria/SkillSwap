import { siteUrl } from "@/lib/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/projects", "/profile", "/auth", "/api", "/payment"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
