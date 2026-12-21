import assert from "node:assert/strict";
import { Readable } from "node:stream";
import test from "node:test";
import { contact } from "./contact.mjs";

const fixture = {
  name: "문의 예시", email: "sample@example.invalid", type: ["Design", "Development"],
  summary: "웹사이트", timeline: "미정", budget: "미정", references: "https://example.invalid",
  collection: true, transfer: true,
};

async function submit(body, transport, headers = {}) {
  const req = Readable.from([Buffer.from(JSON.stringify(body))]);
  req.method = "POST";
  req.headers = { origin: "https://axolotl.zip", "content-type": "application/json", ...headers };
  let status;
  let sent;
  await contact(req, {
    writeHead(code) { status = code; },
    end(data) { sent = JSON.parse(data).sent; },
  }, transport);
  assert.equal(sent, status === 200);
  return status;
}

test("only a valid inquiry with both permissions can leave the server", async () => {
  let calls = 0;
  const unexpected = () => { calls++; };
  for (const changes of [
    { collection: false }, { transfer: "true" }, { transfer: undefined }, { type: [] },
    { type: ["Design", "Not sure"] }, { email: "bad" }, { name: " " }, { summary: "가".repeat(1201) },
  ]) assert.equal(await submit({ ...fixture, ...changes }, unexpected), 400);
  assert.equal(await submit(fixture, unexpected, { origin: "https://example.invalid" }), 403);
  assert.equal(await submit(fixture, unexpected, { "content-type": "text/plain" }), 415);
  assert.equal(await submit({ ...fixture, extra: "a".repeat(17000) }, unexpected), 413);
  assert.equal(calls, 0);
});

test("forward only form fields with an independent identity, never visitor headers", async () => {
  const events = [];
  const deliveries = [];
  const transport = async (url, options) => {
    if (url === "https://pay.axolotl.zip/api/contact") {
      assert.deepEqual(options.headers, { "Content-Type": "application/json", Origin: "https://axolotl.zip" });
      assert.equal(options.redirect, "error");
      deliveries.push(JSON.parse(options.body));
      return Response.json({ sent: true });
    }
    assert.equal(url, "https://us.i.posthog.com/i/v1/analytics/events");
    assert.equal(options.headers.cookie, undefined);
    const { batch } = JSON.parse(options.body);
    assert.equal(batch.length, 1);
    const [event] = batch;
    events.push(event);
    return Response.json({ results: { [event.uuid]: { result: "ok" } } });
  };
  for (let i = 0; i < 2; i++) {
    assert.equal(await submit({ ...fixture, distinct_id: "visitor", extra: "private" }, transport, { cookie: "visitor" }), 200);
  }
  const [event, second] = events;
  const { $geoip_disable, ...inquiry } = event.properties;
  assert.deepEqual(deliveries, [inquiry, inquiry]);
  assert.equal(event.event, "contact_submitted");
  assert.equal(event.options.process_person_profile, false);
  assert.notEqual(event.distinct_id, second.distinct_id);
  assert.notEqual(event.distinct_id, "visitor");
  assert.deepEqual(event.properties.project_types, fixture.type);
  for (const key of ["name", "email", "summary", "timeline", "budget", "references"]) {
    assert.equal(event.properties[key], fixture[key]);
  }
  assert.equal(event.properties.extra, undefined);
  assert.equal(event.properties.distinct_id, undefined);
});

test("require confirmation for this event, even on a 200 response", async () => {
  for (const transport of [
    async () => { throw new Error("timeout"); },
    async () => new Response("unavailable", { status: 503 }),
    async () => Response.json({ results: { wrong: { result: "ok" } } }),
    async (_, { body }) => Response.json({ results: { [JSON.parse(body).batch[0].uuid]: { result: "drop" } } }),
  ]) assert.equal(await submit(fixture, transport), 502);
});

test("retry an unconfirmed inbox delivery once, without sending the analytics event twice", async () => {
  for (const success of [true, false]) {
    let events = 0;
    let attempts = 0;
    const result = await submit(fixture, async (url, { body }) => {
      if (url.startsWith("https://pay.")) {
        attempts++;
        if (attempts === 1) throw new Error("timeout");
        return Response.json({ sent: success });
      }
      events++;
      return Response.json({ results: { [JSON.parse(body).batch[0].uuid]: { result: "ok" } } });
    });
    assert.equal(events, 1);
    assert.equal(attempts, 2);
    assert.equal(result, success ? 200 : 502);
  }
});
