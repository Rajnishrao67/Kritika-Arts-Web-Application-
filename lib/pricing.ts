export interface NamePlateCustomization {
  nameText: string;
  line2Text?: string;
  fontChoice: "marcellus" | "devanagari-serif" | "classic-roman";
  plateSize: "12×15 inch" | "14×18 inch" | "18×24 inch";
  alignment: "center" | "left";
}

export interface CartLineItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  image: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  unitMrp: number;
  quantity: number;
  customization?: NamePlateCustomization;
}

export const FREE_DELIVERY_THRESHOLD = 500;
export const STANDARD_SHIPPING_FEE = 75;
export const EXPRESS_SHIPPING_FEE = 175;

export interface CouponDefinition {
  code: string;
  percentOff: number;
  minSubtotal: number;
  description: string;
}

export const VALID_COUPONS: Record<string, CouponDefinition> = {
  WELCOME10: {
    code: "WELCOME10",
    percentOff: 10,
    minSubtotal: 0,
    description: "10% off your first Kritika Arts order",
  },
};

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  mrpTotal: number;
  productSavings: number;
  couponCode: string | null;
  couponDiscount: number;
  shippingFee: number;
  total: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
}

export function normalizeCouponCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function validateCoupon(rawCode: string, subtotal: number): {
  valid: boolean;
  coupon?: CouponDefinition;
  error?: string;
} {
  const code = normalizeCouponCode(rawCode);
  if (!code) {
    return { valid: false, error: "Enter a coupon code." };
  }
  const coupon = VALID_COUPONS[code];
  if (!coupon) {
    return { valid: false, error: "Invalid coupon code. Try WELCOME10." };
  }
  if (subtotal < coupon.minSubtotal) {
    return {
      valid: false,
      error: `Minimum order of ₹${coupon.minSubtotal} required for ${coupon.code}.`,
    };
  }
  return { valid: true, coupon };
}

export function calculateCartTotals(
  items: CartLineItem[],
  couponCode: string | null,
  shippingMethod: "standard" | "express" = "standard"
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * Math.max(0, item.quantity),
    0
  );
  const mrpTotal = items.reduce(
    (sum, item) => sum + item.unitMrp * Math.max(0, item.quantity),
    0
  );
  const productSavings = Math.max(0, mrpTotal - subtotal);

  let appliedCode: string | null = null;
  let couponDiscount = 0;

  if (couponCode && subtotal > 0) {
    const check = validateCoupon(couponCode, subtotal);
    if (check.valid && check.coupon) {
      appliedCode = check.coupon.code;
      couponDiscount = Math.round((subtotal * check.coupon.percentOff) / 100);
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);

  let shippingFee = 0;
  if (subtotal > 0) {
    if (shippingMethod === "express") {
      shippingFee = EXPRESS_SHIPPING_FEE;
    } else {
      shippingFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    }
  }

  const total = discountedSubtotal + shippingFee;
  const amountToFreeShipping = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeShippingProgress =
    subtotal >= FREE_DELIVERY_THRESHOLD
      ? 100
      : Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return {
    itemCount,
    subtotal,
    mrpTotal,
    productSavings,
    couponCode: appliedCode,
    couponDiscount,
    shippingFee,
    total,
    amountToFreeShipping,
    freeShippingProgress,
  };
}
