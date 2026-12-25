import { db } from "../config/database.js";

const limits = () => db.orm.public.RateLimit;

/** Counts one attempt and returns the total in the current window. */
export async function countHit(key: string, windowMs: number): Promise<number> {
  // Start a new window if the old one has ended.
  await limits()
    .where({ key })
    .where((l) => l.windowStart.lt(new Date(Date.now() - windowMs)))
    .updateAll({ hits: 0, windowStart: new Date() });

  const increment = () =>
    limits()
      .where({ key })
      .updateFirst((l, { fns }) => ({
        hits: fns.raw`${l.hits} + 1`.returns("pg/int4@1"),
      }));

  const row = await increment();
  if (row) return row.hits;

  try {
    await limits().create({ key });
    return 1;
  } catch (error) {
    // Another request created the row first.
    const retried = await increment();
    if (retried) return retried.hits;
    throw error;
  }
}
