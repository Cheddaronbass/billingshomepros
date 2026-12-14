import { publicPages } from "./lib/publicPages";

export const revalidate = 3600;

export default async function sitemap() {
  return publicPages();
}
