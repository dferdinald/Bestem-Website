import assert from "node:assert/strict";
import worker from "./worker.js";

let sent;
globalThis.fetch = async (url, init) => {
  sent = { url, init };
  return Response.json({ candidates: [{ content: { parts: [{ text: "Ages 6 to 16." }] } }] });
};
const ask = (body, origin = "https://bestem.cc", method = "POST") =>
  worker.fetch(new Request("https://w.example", { method, headers: { Origin: origin }, body }), { GEMINI_API_KEY: "test-key" });

const ok = await ask(JSON.stringify({ question: "What ages?" }));
assert.equal(ok.status, 200);
assert.equal((await ok.json()).answer, "Ages 6 to 16.");
assert.equal(sent.init.headers["x-goog-api-key"], "test-key");
assert.ok(!sent.url.includes("test-key"));
assert.equal((await ask("{}", "https://evil.example")).status, 403);
assert.equal((await ask("null")).status, 400);
assert.equal((await ask("not json")).status, 400);
assert.equal((await ask(JSON.stringify({ question: "x".repeat(501) }))).status, 400);
globalThis.fetch = async () => new Response("quota", { status: 429 });
assert.equal((await ask(JSON.stringify({ question: "hi" }))).status, 502);
console.log("worker ok");
