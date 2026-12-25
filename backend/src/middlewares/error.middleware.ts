import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error?.type === "entity.parse.failed") {
    res.status(400).json({ error: "invalidFormat" });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "server" });
};
