import { updateNewsletterSubscriptionAction } from "@/server/actions/engagement";
import { storefrontPost } from "@/server/storefront-http";

export const dynamic = "force-dynamic";

/** Completes (or cancels) a newsletter subscription using the token from the email link. */
export const POST = storefrontPost("storefront.newsletter.confirm", (body) => updateNewsletterSubscriptionAction(body));
