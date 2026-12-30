import { env } from "./env";

/**
 * Link to a page on the public storefront. Shoppers never browse this backend, so links in emails and
 * the admin must point at the first STOREFRONT_URL (APP_URL only when no storefront is configured).
 */
export function storefrontUrl(path: string, e: { APP_URL: string; STOREFRONT_URL?: string[] } = env()): string {
  return new URL(path, e.STOREFRONT_URL?.[0] ?? e.APP_URL).toString();
}
