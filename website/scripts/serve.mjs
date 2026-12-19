import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { build, output } from "./build.mjs";

await build();
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};
const server = createServer(async (request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end();
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(
        new URL(request.url, "http://localhost").pathname,
      );
    } catch {
      response.writeHead(400);
      response.end();
      return;
    }
    const path = resolve(
      output,
      `.${pathname === "/" ? "/index.html" : pathname}`,
    );
    if (!path.startsWith(output + sep)) {
      response.writeHead(403);
      response.end();
      return;
    }
    let body;
    let status = 200;
    let type = types[extname(path)] || "application/octet-stream";
    try {
      const file = await stat(path).catch(() => null);
      if (file?.isFile()) {
        body = await readFile(path);
      } else if (!extname(path) && !pathname.endsWith("/")) {
        body = await readFile(`${path}.html`);
        type = types[".html"];
      } else {
        throw new Error("Not a file");
      }
    } catch {
      body = await readFile(resolve(output, "404.html"));
      status = 404;
      type = types[".html"];
    }
    response.writeHead(status, {
      "Content-Type": type,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch (error) {
    console.error(error.message);
    response.writeHead(500);
    response.end("Preview error");
  }
});
const arg = (name) => {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
};
server.listen(
  Number(arg("--port") || process.env.PORT || 3000),
  arg("--host") || "0.0.0.0",
  () =>
    console.log(
      `Horologium preview listening on port ${server.address().port}`,
    ),
);
