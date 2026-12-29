import { origin, pages } from "./seo";
export default function sitemap() {
  return Object.keys(pages).map((p) => ({ url: origin + p }));
}
