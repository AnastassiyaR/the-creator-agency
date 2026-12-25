import type { RequestHandler } from "express";
import { isRateLimited } from "../services/rate-limit.service.js";

export const rateLimit: RequestHandler = async (req, res, next) => {
  if (await isRateLimited(req.ip ?? "unknown")) {
    res.status(429).json({ error: "tooMany" });
    return;
  }
  next();
};
