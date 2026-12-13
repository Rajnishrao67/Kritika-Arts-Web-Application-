import { z } from "zod";

/**
 * Valid Indian 6-digit PIN code:
 * - First digit 1-9 (cannot start with 0)
 * - Total 6 numeric digits
 */
export const INDIAN_PIN_REGEX = /^[1-9][0-9]{5}$/;

export function isValidIndianPin(pin: string): boolean {
  return INDIAN_PIN_REGEX.test(pin.trim());
}

export interface PinDeliveryEstimate {
  valid: boolean;
  region: string;
  estimatedDays: string;
  codAvailable: boolean;
  message: string;
}

export function estimateDeliveryByPin(pin: string): PinDeliveryEstimate {
  const cleaned = pin.trim();
  if (!isValidIndianPin(cleaned)) {
    return {
      valid: false,
      region: "",
      estimatedDays: "",
      codAvailable: false,
      message: "Enter a valid 6-digit Indian PIN code (e.g. 495677).",
    };
  }

  if (cleaned.startsWith("49")) {
    return {
      valid: true,
      region: "Chhattisgarh",
      estimatedDays: "2–3 working days",
      codAvailable: true,
      message: "Dispatch from Korba · Delivery in 2–3 working days · COD available.",
    };
  }

  if (["1", "2", "3", "4", "5"].includes(cleaned[0])) {
    return {
      valid: true,
      region: "Metro & Central India",
      estimatedDays: "4–5 working days",
      codAvailable: true,
      message: "Insured courier · Delivery in 4–5 working days · COD available.",
    };
  }

  return {
    valid: true,
    region: "Rest of India",
    estimatedDays: "5–7 working days",
    codAvailable: true,
    message: "Insured surface/air courier · Delivery in 5–7 working days · COD available.",
  };
}

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number"),
  addressLine1: z.string().trim().min(5, "Enter house/flat number and street"),
  addressLine2: z.string().trim().optional(),
  city: z.string().trim().min(2, "Enter your city or town"),
  state: z.string().trim().min(2, "Select or enter your state"),
  pincode: z
    .string()
    .trim()
    .regex(INDIAN_PIN_REGEX, "Enter a valid 6-digit Indian PIN code"),
  shippingMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["cod", "razorpay"]),
  orderNotes: z.string().trim().max(400).optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(10, "Enter a phone or WhatsApp number"),
  subject: z.string().trim().min(3, "Enter a brief subject"),
  message: z.string().trim().min(10, "Tell us a little more about your enquiry"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
