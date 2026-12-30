import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: async () => new Headers(), cookies: async () => ({ get: () => undefined }) }));

import { db } from "@/server/db";
import { closeQueues } from "@/server/queue";
import { redis } from "@/server/redis";
import { updateNewsletterSubscriptionAction } from "@/server/actions/engagement";
import { resetState } from "./helpers";

const token = "test-token-0123456789abcdef";
const current = () => db.newsletterSubscriber.findUniqueOrThrow({ where: { token } });

beforeEach(async () => {
  await resetState();
  await db.newsletterSubscriber.create({ data: { email: "reader@example.com", token } });
});

afterAll(async () => {
  await closeQueues();
  await redis().quit();
  await db.$disconnect();
});

describe("newsletter email links", () => {
  it("confirms, then unsubscribes, and can be repeated", async () => {
    expect(await updateNewsletterSubscriptionAction({ token, action: "confirm" })).toMatchObject({ ok: true });
    const confirmed = await current();
    expect(confirmed.status).toBe("CONFIRMED");
    expect(confirmed.confirmedAt).not.toBeNull();

    for (let i = 0; i < 2; i++) {
      expect(await updateNewsletterSubscriptionAction({ token, action: "unsubscribe" })).toMatchObject({ ok: true });
      expect((await current()).status).toBe("UNSUBSCRIBED");
    }
  });

  it("rejects unknown or malformed links without changing anything", async () => {
    for (const input of [{ token: "unknown-token-0123456789", action: "confirm" }, { token, action: "delete" }, {}]) {
      expect(await updateNewsletterSubscriptionAction(input)).toMatchObject({ ok: false, error: expect.stringMatching(/no longer valid/) });
    }
    expect((await current()).status).toBe("PENDING");
  });
});
