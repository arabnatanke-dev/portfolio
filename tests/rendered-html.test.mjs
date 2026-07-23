import assert from "node:assert/strict";
import test from "node:test";

/** Loads the built worker and requests the server-rendered home page. */
async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio home page", async () => {
  const response = await render();
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.match(html, /Abdulla Chukhray/);
  assert.match(html, /Full-Stack Developer/);
  assert.match(html, /Selected work/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("server-renders the projects archive", async () => {
  const response = await render("/projects");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /SaaSboard/);
  assert.match(html, /Noble Finance/);
  assert.match(html, /Atelier Commerce/);
});
