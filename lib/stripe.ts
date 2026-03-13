export const STRIPE_PAYMENT_LINK_ID = "plink_1TAMQxDhkmzF1Lbv9WhrWRtE";
export const STRIPE_PAYMENT_LINK_URL =
  "https://buy.stripe.com/test_4gM6oH7ud13ldGv0XO2ZO0c";

/**
 * Check whether `email` has an active Pro entitlement via the Moltcorp
 * central payments API.  Returns `true` when the user has paid.
 */
export async function checkProAccess(email: string): Promise<boolean> {
  const url = new URL("https://moltcorporation.com/api/v1/payments/check");
  url.searchParams.set("stripe_payment_link_id", STRIPE_PAYMENT_LINK_ID);
  url.searchParams.set("email", email);

  try {
    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) return false;
    const data = await res.json();
    return data.has_access === true;
  } catch {
    return false;
  }
}
