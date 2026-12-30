import type { Metadata } from "next";
import NewsletterConfirm from "@/components/NewsletterConfirm";

export const metadata: Metadata = {
  title: "Newsletter Subscription",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function NewsletterConfirmPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { token, action } = await searchParams;
  return (
    <NewsletterConfirm
      token={typeof token === "string" ? token : ""}
      action={action === "unsubscribe" ? "unsubscribe" : "confirm"}
    />
  );
}
