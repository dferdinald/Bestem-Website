import assert from "node:assert/strict";
import worker from "./worker.js";

let calls, flag, broken;
globalThis.fetch = async (url, init) => {
  calls.push({ url, init, body: JSON.parse(init.body) });
  if (broken) return new Response("no credit", { status: 429 });
  if (url.endsWith("moderations")) return Response.json({ results: [{ flagged: flag(JSON.parse(init.body).input) }] });
  return Response.json({ output: [{ type: "reasoning" }, { type: "message", content: [{ type: "output_text", text: "Ages 6 to 16." }] }] });
};
let ip = 0;
const ask = async (question, { origin = "https://bestem.cc", from = `ip${ip++}`, body } = {}) => {
  calls = [];
  const res = await worker.fetch(
    new Request("https://w.example", { method: "POST", headers: { Origin: origin, "CF-Connecting-IP": from }, body: body ?? JSON.stringify({ question }) }),
    { OPENAI_API_KEY: "test-key" },
  );
  return { status: res.status, answer: res.status === 403 ? "" : (await res.json()).answer };
};

flag = () => false;
assert.deepEqual(await ask("What ages?"), { status: 200, answer: "Ages 6 to 16." });
assert.equal(calls.length, 3);
assert.equal(calls[1].init.headers.Authorization, "Bearer test-key");
assert.equal(calls[1].body.store, false);
assert.equal((await ask("hi", { origin: "https://evil.example" })).status, 403);
for (const body of ["null", "not json"]) assert.equal((await ask("", { body })).status, 400);
assert.equal((await ask("x".repeat(501))).status, 400);
for (const q of ["call me on 024 412 3456", "I'm at kid@example.com"]) {
  assert.equal((await ask(q)).status, 400);
  assert.equal(calls.length, 0);
}
assert.equal((await ask("Do you take ages 6 to 16 in 2027?")).status, 200);

flag = (text) => text === "bad";
assert.match((await ask("bad")).answer, /112/);
assert.equal(calls.length, 1);
flag = (text) => text === "Ages 6 to 16.";
assert.equal((await ask("What ages?")).status, 502);

flag = () => false;
for (let i = 0; i < 8; i++) assert.equal((await ask("hi", { from: "same" })).status, 200);
assert.equal((await ask("hi", { from: "same" })).status, 429);
broken = true;
assert.equal((await ask("hi")).status, 502);
assert.equal(calls.length, 1);
console.log("worker ok");
