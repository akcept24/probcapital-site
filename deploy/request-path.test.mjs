import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { parseRequestTarget, publicFile } from "./request-path.mjs";

test("normal browser targets preserve decoded pathname and query", () => {
  const parsed = parseRequestTarget("/guide/new%20page?lang=en");
  assert.equal(parsed.pathname, "/guide/new page");
  assert.equal(parsed.url.searchParams.get("lang"), "en");
});

test("invalid input does not escape the HTTP request handler as an exception", () => {
  for (const target of [undefined, "", "not-an-http-path", "/incomplete%"]) {
    assert.equal(parseRequestTarget(target), null);
  }
});

test("the file resolver permits a known public file and rejects absent files and directories", () => {
  const root = fileURLToPath(new URL(".", import.meta.url));
  assert.equal(publicFile(root, "/request-path.mjs"), fileURLToPath(new URL("./request-path.mjs", import.meta.url)));
  assert.equal(publicFile(root, "/missing-file.txt"), null);
  assert.equal(publicFile(root, "/"), null);
});
