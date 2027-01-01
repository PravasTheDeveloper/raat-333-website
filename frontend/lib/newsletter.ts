import { API_URL } from "./config";

/**
 * Newsletter signup. Until NEXT_PUBLIC_API_URL is set nothing is sent or stored:
 * the promise just resolves so the interface can be used.
 */
export async function subscribeToNewsletter(email: string): Promise<void> {
  if (!API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return;
  }
  const res = await fetch(`${API_URL}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error(`Newsletter signup failed with ${res.status}`);
}
