const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://aegiswing.com";

export default function sitemap() {
  const lastModified = new Date();
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/careers", priority: 0.8, changeFrequency: "monthly" },
    { path: "/standards", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/web-vapt", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/api-security", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/mobile-vapt", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/cloud-security", priority: 0.9, changeFrequency: "monthly" },
    { path: "/request-assessment", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
