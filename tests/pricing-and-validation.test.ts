import { describe, expect, it } from "vitest";
import {
  calculateCartTotals,
  validateCoupon,
  type CartLineItem,
} from "../lib/pricing";
import { estimateDeliveryByPin, isValidIndianPin } from "../lib/validation";

const SAMPLE_MALA: CartLineItem = {
  key: "ka-mala-004::karungali-54-silver",
  productId: "ka-mala-004",
  slug: "original-karungali-mala-8mm",
  title: "Original Karungali Mala (8mm, 54 Beads)",
  image: "/products/original-karungali-mala-8mm/1.jpg",
  variantId: "karungali-54-silver",
  variantLabel: "8 mm · 54 Beads (Silver Caps)",
  unitPrice: 499,
  unitMrp: 600,
  quantity: 1,
};

const SAMPLE_DIYA: CartLineItem = {
  key: "ka-diya-001::akhand-medium",
  productId: "ka-diya-001",
  slug: "pure-brass-akhand-jyot-diya",
  title: "Pure Brass Akhand Jyot Diya",
  image: "/products/pure-brass-akhand-jyot-diya/1.jpg",
  variantId: "akhand-medium",
  variantLabel: "Standard",
  unitPrice: 918,
  unitMrp: 1025,
  quantity: 2,
};

describe("Cart totals & free-shipping logic", () => {
  it("charges ₹75 standard shipping when subtotal is below ₹500", () => {
    const totals = calculateCartTotals([SAMPLE_MALA], null, "standard");
    expect(totals.subtotal).toBe(499);
    expect(totals.shippingFee).toBe(75);
    expect(totals.amountToFreeShipping).toBe(1);
    expect(totals.total).toBe(574);
  });

  it("unlocks free standard shipping when subtotal reaches ₹500+", () => {
    const totals = calculateCartTotals([SAMPLE_DIYA], null, "standard");
    expect(totals.subtotal).toBe(1836);
    expect(totals.shippingFee).toBe(0);
    expect(totals.amountToFreeShipping).toBe(0);
    expect(totals.total).toBe(1836);
  });

  it("charges ₹175 for express shipping even above ₹500", () => {
    const totals = calculateCartTotals([SAMPLE_DIYA], null, "express");
    expect(totals.shippingFee).toBe(175);
    expect(totals.total).toBe(2011);
  });
});

describe("Coupon logic (WELCOME10)", () => {
  it("accepts case-insensitive WELCOME10 and applies 10% discount", () => {
    const check = validateCoupon("  welcome10 ", 1000);
    expect(check.valid).toBe(true);
    expect(check.coupon?.code).toBe("WELCOME10");

    const totals = calculateCartTotals([SAMPLE_DIYA], "welcome10", "standard");
    expect(totals.couponCode).toBe("WELCOME10");
    expect(totals.couponDiscount).toBe(184); // Math.round(1836 * 0.10)
    expect(totals.total).toBe(1836 - 184);
  });

  it("rejects unknown coupon codes cleanly", () => {
    const check = validateCoupon("FAKE50", 1000);
    expect(check.valid).toBe(false);
    expect(check.error).toContain("Invalid coupon");
  });
});

describe("Indian 6-digit PIN validation", () => {
  it("accepts valid 6-digit Indian PIN codes like Korba 495677", () => {
    expect(isValidIndianPin("495677")).toBe(true);
    const estimate = estimateDeliveryByPin("495677");
    expect(estimate.valid).toBe(true);
    expect(estimate.region).toBe("Chhattisgarh");
  });

  it("rejects leading zeros, short codes, and non-digits", () => {
    expect(isValidIndianPin("095677")).toBe(false);
    expect(isValidIndianPin("49567")).toBe(false);
    expect(isValidIndianPin("49567A")).toBe(false);
    expect(estimateDeliveryByPin("000000").valid).toBe(false);
  });
});
