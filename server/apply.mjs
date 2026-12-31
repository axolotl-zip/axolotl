const TARGET = process.env.APPLY_ORIGIN || "https://admin.axolotl.zip";
const reply = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
};

export const applyPath = /^\/api\/apply\/([a-z0-9-]{1,40})$/;

export async function apply(req, res, event, request = fetch) {
  if (req.method !== "GET" && req.method !== "POST") return reply(res, 405, { sent: false });
  let body;
  if (req.method === "POST") {
    if (req.headers.origin !== "https://axolotl.zip") return reply(res, 403, { sent: false });
    if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json") return reply(res, 415, { sent: false });
    const chunks = [];
    let size = 0;
    try {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 16384) return reply(res, 413, { sent: false });
        chunks.push(chunk);
      }
    } catch {
      return reply(res, 400, { sent: false });
    }
    body = Buffer.concat(chunks);
  }
  // The form sends a request id, so repeating a lost request never adds a second application.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await request(`${TARGET}/api/apply/${event}`, {
        method: req.method,
        redirect: "error",
        signal: AbortSignal.timeout(6000),
        headers: { "Content-Type": "application/json", Origin: "https://axolotl.zip" },
        body,
      });
      if (response.status < 500) return reply(res, response.status, await response.json());
    } catch {}
  }
  return reply(res, 502, { sent: false });
}
