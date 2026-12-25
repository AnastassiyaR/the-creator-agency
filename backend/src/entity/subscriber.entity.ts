import { or } from "@prisma/orm-postgres/orm-client";
import { db } from "../config/database.js";

const subscribers = () => db.orm.public.Subscriber;

/**
 * Stores a new token. Returns false if the address is already confirmed
 * or was emailed less than two minutes ago.
 */
export async function saveToken(
  email: string,
  tokenHash: string,
  statusHash: string,
  expiresAt: Date,
): Promise<boolean> {
  const now = new Date();
  const values = {
    tokenHash,
    statusHash,
    tokenExpiresAt: expiresAt,
    lastSentAt: now,
  };
  const cooldown = new Date(now.getTime() - 2 * 60 * 1000);

  const updated = await subscribers()
    .where((s) =>
      // one statement, so two requests cannot both pass
      or(s.lastSentAt.isNull(), s.lastSentAt.lt(cooldown)),
    )
    .where({ email, confirmedAt: null })
    .updateAndCount(values);
  if (updated > 0) return true;

  if (await subscribers().first({ email })) return false;

  try {
    await subscribers().create({ email, ...values });
    return true;
  } catch (error) {
    // Another request created the row first.
    if (await subscribers().first({ email })) return false;
    throw error;
  }
}

export async function clearCooldown(email: string) {
  await subscribers().where({ email }).updateAll({ lastSentAt: null });
}

/** Returns null if the link is invalid or expired. */
export async function confirmByToken(tokenHash: string) {
  const [row] = await subscribers()
    .where({ tokenHash })
    .where((s) => s.tokenExpiresAt.gt(new Date()))
    .updateAll({
      confirmedAt: new Date(),
      tokenHash: null,
      tokenExpiresAt: null,
    });
  return row ?? null;
}

export async function isConfirmed(statusHashes: string[]): Promise<boolean> {
  const row = await subscribers()
    .where((s) => s.statusHash.in(statusHashes))
    .where((s) => s.confirmedAt.isNotNull())
    .first();
  return row !== null;
}
