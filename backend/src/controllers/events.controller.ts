import type { Request, Response } from "express";
import * as subscribers from "../entity/subscriber.entity.js";
import * as status from "../services/status.service.js";
import { isToken, sha256 } from "../utils/token.js";

const MAX_STREAMS = 1000;
const HEARTBEAT = 15 * 1000;
// The browser reconnects by itself, so no stream has to stay open for long.
const LIFETIME = 10 * 60 * 1000;

let openStreams = 0;

// Server-Sent Events: sends "confirmed" once, at once if it already happened.
export async function events(req: Request, res: Response) {
  const ids = String(req.query.ids ?? "").split(",").filter(isToken);
  if (ids.length === 0 || ids.length > 5) {
    res.status(400).end();
    return;
  }
  if (openStreams >= MAX_STREAMS) {
    res.status(503).end();
    return;
  }
  openStreams += 1;

  const hashes = ids.map(sha256);
  let heartbeat: NodeJS.Timeout | undefined;
  let lifetime: NodeJS.Timeout | undefined;
  let done = false;

  const cleanup = () => {
    if (done) return;
    done = true;
    openStreams -= 1;
    stopListening();
    clearInterval(heartbeat);
    clearTimeout(lifetime);
  };
  const open = () => {
    if (res.headersSent) return;
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    });
    res.write("retry: 3000\n\n");
  };
  const sendConfirmed = () => {
    if (done) return;
    cleanup();
    open();
    res.end("event: confirmed\ndata: true\n\n");
  };

  // Listen before reading the database, so a click in between is not missed.
  const stopListening = status.listen(hashes, sendConfirmed);
  res.on("close", cleanup);

  try {
    if (await subscribers.isConfirmed(hashes)) sendConfirmed();
  } catch (error) {
    cleanup();
    throw error;
  }
  if (done) return;

  open();
  heartbeat = setInterval(() => res.write(": ping\n\n"), HEARTBEAT);
  lifetime = setTimeout(() => res.end(), LIFETIME);
}
