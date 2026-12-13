// Runs after `vite build`: renders <App /> to HTML and puts it inside
// <div id="root"> in dist/index.html. The browser bundle then takes over as usual.
import { build } from "vite";
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ssrOut = path.join(root, "dist-ssr");

await build({
  root,
  logLevel: "error", // the SSR pass warns about unused React default imports; harmless
  build: { ssr: "src/entry-server.jsx", outDir: ssrOut, emptyOutDir: true, copyPublicDir: false },
});

const { render } = await import(pathToFileURL(path.join(ssrOut, "entry-server.mjs")).href);
const indexPath = path.join(root, "dist", "index.html");
const html = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("prerender: root div not found in dist/index.html");

await writeFile(indexPath, html.replace(marker, `<div id="root">${render()}</div>`));
await rm(ssrOut, { recursive: true, force: true });
console.log("prerendered dist/index.html");
