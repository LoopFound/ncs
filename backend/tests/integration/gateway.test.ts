import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

const rz = vi.hoisted(() => ({ createRazorpayOrder: vi.fn() }));
vi.mock("@/server/services/payments/razorpay", async (orig) => ({
  ...(await orig<typeof import("@/server/services/payments/razorpay")>()),
  createRazorpayOrder: rz.createRazorpayOrder,
}));
vi.mock("@/server/env", async (orig) => {
  const actual = await orig<typeof import("@/server/env")>();
  return { ...actual, features: { ...actual.features, razorpay: () => true } };
});

import { db } from "@/server/db";
import { closeQueues } from "@/server/queue";
import { redis } from "@/server/redis";
import { placeOrder } from "@/server/services/checkout";
import { fillCart, makeProduct, makeUser, resetState, seedShipping, testAddress } from "./helpers";

beforeEach(async () => {
  await resetState();
  await seedShipping();
});

afterAll(async () => {
  await closeQueues();
  await redis().quit();
  await db.$disconnect();
});

describe("payment gateway failure", () => {
  it("cancels the order, releases stock and gives the bag back", async () => {
    rz.createRazorpayOrder.mockRejectedValueOnce(new Error("gateway down"));
    const { variant } = await makeProduct({ stock: 3 });
    const user = await makeUser();
    await fillCart(user.id, variant.id, 2);

    await expect(
      placeOrder(user, { address: testAddress, paymentMethod: "RAZORPAY", addFallPico: false, giftWrap: false, saveAddress: false }),
    ).rejects.toThrow(/Your bag has been kept/);

    expect((await db.order.findFirstOrThrow({ where: { userId: user.id } })).status).toBe("CANCELLED");
    expect((await db.productVariant.findUniqueOrThrow({ where: { id: variant.id } })).stock).toBe(3);
    const items = await db.cartItem.findMany({ where: { cart: { userId: user.id } } });
    expect(items).toEqual([expect.objectContaining({ variantId: variant.id, quantity: 2 })]);
  });
});
