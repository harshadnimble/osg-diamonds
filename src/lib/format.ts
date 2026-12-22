export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const SERVICEABLE_PINCODE_PREFIXES = [
  "11", "12", "14", "16", "20", "30", "38", "40", "41", "44",
  "50", "56", "60", "64", "68", "70", "75", "80",
];

export function checkPincodeDelivery(pincode: string): {
  valid: boolean;
  serviceable: boolean;
  message: string;
  estimatedDays?: string;
} {
  const cleaned = pincode.trim();
  if (!/^\d{6}$/.test(cleaned)) {
    return {
      valid: false,
      serviceable: false,
      message: "Please enter a valid 6-digit Indian PIN code.",
    };
  }
  const prefix = cleaned.slice(0, 2);
  const isMetro = ["11", "40", "56", "60", "50", "70", "41", "38"].includes(prefix);
  if (SERVICEABLE_PINCODE_PREFIXES.includes(prefix)) {
    return {
      valid: true,
      serviceable: true,
      message: isMetro
        ? "Complimentary insured express delivery available in 3–5 business days."
        : "Complimentary insured courier delivery available in 5–8 business days.",
      estimatedDays: isMetro ? "3–5 business days" : "5–8 business days",
    };
  }
  return {
    valid: true,
    serviceable: true,
    message: "Insured delivery available in 7–10 business days via our boutique courier.",
    estimatedDays: "7–10 business days",
  };
}
