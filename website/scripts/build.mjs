import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
export const output = join(root, "dist");

export async function build() {
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  // An explicit public tree: never copy the repo, credentials, tests, or tooling.
  await cp(join(root, "src"), output, { recursive: true });
  await cp(join(root, "public"), output, { recursive: true });
  const screenshots = {
    "01-calendar-and-world-clocks.png": "app-light.png",
    "02-time-travel.png": "app-time-travel.png",
    "05-dark-mode.png": "app-dark.png",
    "07-custom-location.png": "app-location.png",
    "21-custom-accent-dark.png": "app-accent.png",
  };
  await mkdir(join(output, "assets"), { recursive: true });
  for (const [source, target] of Object.entries(screenshots)) {
    await cp(
      resolve(root, "../docs/previews", source),
      join(output, "assets", target),
    );
  }
  let count = 0;
  let bytes = 0;
  async function measure(path) {
    for (const entry of await readdir(path, { withFileTypes: true })) {
      const name = join(path, entry.name);
      if (entry.isDirectory()) await measure(name);
      else {
        count++;
        bytes += (await stat(name)).size;
      }
    }
  }
  await measure(output);
  console.log(
    `Built ${count} public files (${Math.round(bytes / 1024)} KiB) in website/dist.`,
  );
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await build();
