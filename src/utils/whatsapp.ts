/** Shared Unichem / SKM sales WhatsApp (matches Contact section). */
export const WHATSAPP_NUMBER = "919500084440";

export type WhatsAppOrderLine = {
  name: string;
  quantity: number;
  price: number;
};

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Clear order enquiry with unit price, line totals, and grand total. */
export function buildCartOrderMessage(lines: WhatsAppOrderLine[]): string {
  if (lines.length === 0) {
    return "Hello Unichem / SKM,\n\nI would like to enquire about your products.";
  }

  const productBlock = lines
    .map((line, index) => {
      const unit = line.price;
      const lineTotal = unit * line.quantity;
      return [
        `${index + 1}. ${line.name}`,
        `    Qty: × ${line.quantity}`,
        `    Unit price: ${formatInr(unit)}`,
        `    Line total: ${formatInr(lineTotal)}`,
      ].join("\n");
    })
    .join("\n\n");

  const totalUnits = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  return [
    "Hello Unichem / SKM,",
    "",
    "I would like to enquire about / order the following products:",
    "",
    productBlock,
    "",
    "────────────────",
    `Total items: ${lines.length} product(s), ${totalUnits} unit(s)`,
    `Grand total: ${formatInr(subtotal)}`,
    "",
    "Please confirm availability, final pricing, and delivery details.",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildCartOrderUrl(lines: WhatsAppOrderLine[]): string {
  return buildWhatsAppUrl(buildCartOrderMessage(lines));
}
