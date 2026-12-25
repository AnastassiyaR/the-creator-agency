import { env } from "../config/env.js";
import type { SignupError } from "../types/signup.js";

// Only these block the form. Anything else, including an outage, lets it through.
const REJECTED: Record<string, SignupError> = {
  INVALID_FORMAT: "invalidFormat",
  INVALID_DOMAIN: "invalidDomain",
  DISPOSABLE: "disposable",
};

export async function verifyEmail(email: string): Promise<SignupError | null> {
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "invalidFormat";
  }

  try {
    const url = new URL(env.verifierUrl);
    url.searchParams.set("email", email);
    const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) throw new Error(`Verifier returned ${response.status}`);
    const { status } = (await response.json()) as { status: string };
    return REJECTED[status] ?? null;
  } catch (error) {
    console.warn("Email verifier unavailable:", error);
    return null;
  }
}
