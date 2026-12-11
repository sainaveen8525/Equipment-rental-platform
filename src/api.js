import { API_URL, BIZ } from "./config.js";

export const smsLink = (number, text) => `sms:${number}?&body=${encodeURIComponent(text)}`;

export function orderText(customer, items) {
  const lines = items.map((i) => `- ${i.qty} x ${i.name}`).join("\n");
  return (
    `New equipment request\n${lines}\n` +
    `Name: ${customer.name}\nPhone: ${customer.phone}\nEmail: ${customer.email}\n` +
    `Site: ${customer.site}\nStart: ${customer.start}, ${customer.days} day(s)` +
    (customer.notes ? `\nNotes: ${customer.notes}` : "")
  );
}

/**
 * Sends the order.
 * - No VITE_API_URL: returns an sms: link that opens the phone's SMS app (customer taps send).
 * - With VITE_API_URL: POSTs to the backend, which will send SMS + email automatically (step 2).
 */
export async function submitOrder({ customer, items }) {
  if (!API_URL) {
    return { mode: "sms", link: smsLink(BIZ.phone, orderText(customer, items)) };
  }
  const res = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customer, items }),
  });
  if (!res.ok) throw new Error("We couldn’t send your request. Please try again.");
  return { mode: "api", ...(await res.json()) };
}
