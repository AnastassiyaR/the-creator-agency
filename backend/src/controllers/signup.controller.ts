import type { Request, Response } from "express";
import * as signup from "../services/signup.service.js";
import { isToken } from "../utils/token.js";

const page = (body: string) => `<!doctype html><meta charset="utf-8">
<meta name="viewport" content="width=device-width"><title>Email confirmation</title>
<body style="font-family:sans-serif;text-align:center;padding:64px 24px">${body}`;

const expired = (res: Response) =>
  res
    .status(400)
    .send(page(`<p>This link is invalid or expired.</p><a href="/">Sign up again</a>`));

export async function subscribe(req: Request, res: Response) {
  const raw: unknown = req.body?.email;
  const email = typeof raw === "string" ? raw.trim().toLowerCase() : "";

  const result = await signup.subscribe(email);
  res.status(result.error ? 400 : 200).json(result);
}

// Opening the link only shows a button: mail scanners open links automatically.
export function showConfirm(req: Request, res: Response) {
  const token = String(req.query.token ?? "");
  if (!isToken(token)) {
    expired(res);
    return;
  }

  res.send(
    page(`<form method="post">
<input type="hidden" name="token" value="${token}">
<button type="submit">Confirm my email</button></form>`),
  );
}

export async function confirm(req: Request, res: Response) {
  if (await signup.confirm(String(req.body?.token ?? ""))) {
    res.send(page("<p>Your email is confirmed. Thank you!</p>"));
  } else {
    expired(res);
  }
}
