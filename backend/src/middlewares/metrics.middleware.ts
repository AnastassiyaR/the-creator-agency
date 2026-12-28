import type { RequestHandler } from "express";
import * as metrics from "../services/metrics.service.js";

export const collectMetrics: RequestHandler = (req, res, next) => {
  const start = process.hrtime.bigint();
  // "close" also fires when the client leaves early, unlike "finish".
  res.once("close", () => {
    // The route pattern, not the URL, so tokens and emails never become labels.
    const route = String(req.route?.path ?? "other");
    const seconds = Number(process.hrtime.bigint() - start) / 1e9;
    metrics.record(req.method, route, res.statusCode, seconds);
  });
  next();
};
