export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  storeName: process.env.NEXT_PUBLIC_STORE_NAME || "Kritika Arts",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919425224572",
  phoneDisplay: "+91 94252 24572",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kritikaartskorba@gmail.com",
  address: "Plot No. 16, Geeta Velly, Sanjay Nagar, Korba, C.G., 495677, India",
  freeShippingThreshold: Number(process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD || 500),
  catalogProvider: process.env.CATALOG_PROVIDER || "local",
} as const;
