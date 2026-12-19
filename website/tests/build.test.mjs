import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import { extname, join } from "node:path";
import { build, output } from "../scripts/build.mjs";

test("public build contains only site content with resolvable local assets and anchors", async () => {
  await build();
  const html = await readFile(join(output, "index.html"), "utf8");
  const reference = await readFile(join(output, "design-system.html"), "utf8");
  const manifest = JSON.parse(
    await readFile(join(output, "site.webmanifest"), "utf8"),
  );
  const references = new Set();
  for (const filename of ["index.html", "404.html", "design-system.html", "privacy.html"]) {
    const page = await readFile(join(output, filename), "utf8");
    for (const match of page.matchAll(/(?:src|href)="(\/[^"#]*)"/g))
      references.add(match[1]);
    const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    const uniqueIds = new Set(ids);
    assert.equal(ids.length, uniqueIds.size, `Duplicate IDs in ${filename}`);
    for (const match of page.matchAll(/(?:href|xlink:href)="#([^"]+)"/g))
      assert.ok(uniqueIds.has(match[1]), `Missing anchor ${match[1]} in ${filename}`);
  }
  for (const icon of manifest.icons) references.add(icon.src);
  for (const reference of references) {
    const path = join(output, reference === "/" ? "index.html" : reference);
    await access(path).catch((error) => {
      if (extname(path)) throw error;
      return access(`${path}.html`);
    });
  }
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
      /(?:^|\/)(?:node_modules|scripts|tests|\.git|\.env|\.impeccable)|package\.json|cloudflare|(?:AGENTS|DESIGN)\.md/.test(
        name,
      ),
    ),
  );
  const releaseLink = "https://github.com/hirechester/horologium/releases/latest";
  for (const page of [html, reference]) {
    const downloadButtons = page.matchAll(
      /class="button button-gold"\s+href="([^"]+)"/g,
    );
    assert.deepEqual(Array.from(downloadButtons, ([, url]) => url), [
      releaseLink,
      releaseLink,
    ]);
  }
  assert.ok(
    (await readFile(join(output, "404.html"), "utf8")).includes("noindex"),
  );
  assert.match(reference, /<meta name="robots" content="noindex"\s*\/>/);
  assert.ok(
    !(await readFile(join(output, "sitemap.xml"), "utf8")).includes("design-system"),
    "The contributor reference stays outside the marketing sitemap",
  );
  assert.equal(
    manifest.display,
    "browser",
    "Marketing page must not pretend to be an installable mobile app",
  );
});
