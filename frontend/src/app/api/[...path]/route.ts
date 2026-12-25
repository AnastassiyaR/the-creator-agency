// Forwards /api requests to the backend. A rewrite in next.config.js would be
// shorter, but it does not pass the visitor's IP address on.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

async function forward(request: Request) {
  const { pathname, search } = new URL(request.url);
  const headers = new Headers();
  for (const name of ["content-type", "x-forwarded-for"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  // The events stream stays open until the visitor leaves; the rest must be quick.
  const stream = pathname === "/api/events";

  try {
    const response = await fetch(new URL(pathname + search, BACKEND_URL), {
      method: request.method,
      headers,
      body: request.method === "GET" ? undefined : await request.arrayBuffer(),
      cache: "no-store",
      signal: stream ? request.signal : AbortSignal.timeout(20000),
    });
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") ?? "text/plain",
        // no-transform stops compression from holding events back.
        ...(stream && {
          "Cache-Control": "no-cache, no-transform",
          "X-Accel-Buffering": "no",
        }),
      },
    });
  } catch (error) {
    if (!request.signal.aborted) console.error("Backend unavailable:", error);
    return Response.json({ error: "server" }, { status: 502 });
  }
}

export { forward as GET, forward as POST };
