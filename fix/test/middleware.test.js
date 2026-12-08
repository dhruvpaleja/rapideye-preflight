import { test } from "node:test";
import assert from "node:assert/strict";
import { onRequest, redirectFor } from "../functions/_middleware.js";

test("mirror paths go to the same path on the real domain", () => {
  assert.equal(
    redirectFor("https://rapideye-seo-tools.pages.dev/blog/what-is-rapideye-ai-damage-detection-str/?ref=x"),
    "https://rapideyeinspections.com/blog/what-is-rapideye-ai-damage-detection-str/?ref=x",
  );
});

test("real domain and preview deploys are left alone", () => {
  assert.equal(redirectFor("https://rapideyeinspections.com/blog/"), null);
  assert.equal(redirectFor("https://3f2a1b.rapideye-seo-tools.pages.dev/blog/"), null);
});

test("onRequest answers 301 on the mirror and passes through elsewhere", async () => {
  const r = await onRequest({ request: new Request("https://rapideye-seo-tools.pages.dev/tools/"), next: () => new Response("site") });
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), "https://rapideyeinspections.com/tools/");
  const ok = await onRequest({ request: new Request("https://rapideyeinspections.com/tools/"), next: () => new Response("site") });
  assert.equal(await ok.text(), "site");
});
