import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import { join } from "node:path";
import { build, output } from "../scripts/build.mjs";

test("public build contains only site content with resolvable local assets and anchors", async () => {
  await build();
  const html = await readFile(join(output, "index.html"), "utf8");
  const manifest = JSON.parse(
    await readFile(join(output, "site.webmanifest"), "utf8"),
  );
  const references = new Set(
    [...html.matchAll(/(?:src|href)="(\/[^"#]*)"/g)].map((match) => match[1]),
  );
  for (const icon of manifest.icons) references.add(icon.src);
  for (const reference of references)
    await access(join(output, reference === "/" ? "index.html" : reference));
  const ids = new Set(
    [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  );
  for (const match of html.matchAll(/(?:href|xlink:href)="#([^"]+)"/g))
    assert.ok(ids.has(match[1]), `Missing anchor ${match[1]}`);
  const allFiles = [];
  async function walk(path, prefix = "") {
    for (const entry of await readdir(path, { withFileTypes: true })) {
      if (entry.isDirectory())
        await walk(join(path, entry.name), `${prefix}${entry.name}/`);
      else allFiles.push(`${prefix}${entry.name}`);
    }
  }
  await walk(output);
  assert.ok(
    !allFiles.some((name) =>
      /(?:^|\/)(?:node_modules|scripts|tests|\.git|\.env)|package\.json|cloudflare/.test(
        name,
      ),
    ),
  );
  assert.ok(
    html.includes("https://github.com/hirechester/horologium/releases"),
  );
  assert.ok(
    !html.includes("releases/latest"),
    "No published release exists yet",
  );
  assert.ok(
    (await readFile(join(output, "404.html"), "utf8")).includes("noindex"),
  );
  assert.equal(
    manifest.display,
    "browser",
    "Marketing page must not pretend to be an installable mobile app",
  );
});
