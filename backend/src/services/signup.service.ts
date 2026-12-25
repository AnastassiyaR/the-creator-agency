import { env } from "../config/env.js";
import * as subscribers from "../entity/subscriber.entity.js";
import type { SignupError } from "../types/signup.js";
import { createToken, isToken, sha256 } from "../utils/token.js";
import { sendConfirmationEmail } from "./email.service.js";
import * as status from "./status.service.js";
import { verifyEmail } from "./verify-email.service.js";

const DAY = 24 * 60 * 60 * 1000;

type SubscribeResult =
  | { error: SignupError }
  | { error: null; statusId: string };

export async function subscribe(email: string): Promise<SubscribeResult> {
  const invalid = await verifyEmail(email);
  if (invalid) return { error: invalid };

  const token = createToken();
  // Lets this browser, and nobody else, ask whether the email was confirmed.
  const statusId = createToken();
  const expiresAt = new Date(Date.now() + DAY);

  const saved = await subscribers.saveToken(
    email,
    sha256(token),
    sha256(statusId),
    expiresAt,
  );
  if (saved) {
    try {
      await sendConfirmationEmail(
        email,
        `${env.appUrl}/api/confirm?token=${token}`,
      );
    } catch (error) {
      // Let the user retry straight away.
      await subscribers.clearCooldown(email);
      throw error;
    }
  }

  // Same answer either way, so nobody can probe who is subscribed.
  // If nothing was saved, this ID simply never matches.
  return { error: null, statusId };
}

export async function confirm(token: string): Promise<boolean> {
  if (!isToken(token)) return false;
  const row = await subscribers.confirmByToken(sha256(token));
  if (row?.statusHash) status.notify(row.statusHash);
  return row !== null;
}
