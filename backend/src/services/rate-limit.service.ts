import { countHit } from "../entity/rate-limit.entity.js";
import { sha256 } from "../utils/token.js";

const MAX_PER_HOUR = 5;
const HOUR = 60 * 60 * 1000;

export async function isRateLimited(ip: string): Promise<boolean> {
  return (await countHit(sha256(ip), HOUR)) > MAX_PER_HOUR;
}
