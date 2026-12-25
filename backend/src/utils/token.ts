import { createHash, randomBytes } from "node:crypto";

export const createToken = () => randomBytes(32).toString("hex");

export const sha256 = (value: string) =>
  createHash("sha256").update(value).digest("hex");

export const isToken = (value: string) => /^[a-f0-9]{64}$/.test(value);
