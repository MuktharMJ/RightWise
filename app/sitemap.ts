import { isPublic } from "./access";
import { origin, pages } from "./seo";
export default function sitemap() {
  return Object.keys(pages)
    .filter(isPublic)
    .map((p) => ({ url: origin + p }));
}
