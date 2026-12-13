export type PaymentMethod = "cod" | "razorpay";

export interface PaymentIntentRequest {
  orderId: string;
  amountInr: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  method: PaymentMethod;
}

export interface PaymentResult {
  success: boolean;
  paymentId: string;
  method: PaymentMethod;
  status: "confirmed_cod" | "paid_mock_razorpay" | "failed";
  providerLabel: string;
  timestamp: string;
}

/**
 * Payment adapter interface — currently mocks Razorpay UPI/Card & COD locally.
 * Swap this function body with server-side Razorpay Order creation + signature
 * verification when going live with NEXT_PUBLIC_RAZORPAY_KEY_ID.
 */
export async function processPayment(request: PaymentIntentRequest): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  if (request.method === "cod") {
    return {
      success: true,
      paymentId: `COD-${request.orderId}`,
      method: "cod",
      status: "confirmed_cod",
      providerLabel: "Cash on Delivery (Pay at Doorstep)",
      timestamp: new Date().toISOString(),
    };
  }

  const randomToken = Math.random().toString(36).slice(2, 10).toUpperCase();
  return {
    success: true,
    paymentId: `pay_mock_${randomToken}`,
    method: "razorpay",
    status: "paid_mock_razorpay",
    providerLabel: "UPI / Card (Mocked Razorpay Sandbox)",
    timestamp: new Date().toISOString(),
  };
}
