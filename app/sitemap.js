import { SITE } from "../lib/site";
export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/earn`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
}
