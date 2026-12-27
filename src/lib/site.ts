/**
 * Canonical site origin. Set NEXT_PUBLIC_SITE_URL in production when a
 * custom domain is connected; the fallback is the currently live deployment
 * so sitemap/canonical URLs never point at a domain that is not serving.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cyber-cafe-tool.vercel.app";
