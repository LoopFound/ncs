import { describe, expect, it } from "vitest";
import { storefrontUrl } from "@/server/storefront-url";

describe("storefrontUrl", () => {
  it("links to the first storefront origin", () => {
    const e = { APP_URL: "https://admin.example.com", STOREFRONT_URL: ["https://shop.example.com", "https://www.example.com"] };
    expect(storefrontUrl("/account", e)).toBe("https://shop.example.com/account");
  });

  it("falls back to APP_URL when no storefront is configured", () => {
    expect(storefrontUrl("/", { APP_URL: "https://ncsanthanam.in", STOREFRONT_URL: [] })).toBe("https://ncsanthanam.in/");
  });
});
