import { cp, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { cwd } from "node:process";

const root = cwd();
const standalone = join(root, ".next", "standalone");
const publicDir = join(root, "public");
const staticDir = join(root, ".next", "static");
const standaloneStaticDir = join(standalone, ".next", "static");

try {
  await stat(join(standalone, "server.js"));
} catch {
  throw new Error("Standalone server.js tidak ditemukan. Jalankan next build dengan output: standalone.");
}

await mkdir(standaloneStaticDir, { recursive: true });
await cp(publicDir, join(standalone, "public"), { recursive: true, force: true });
await cp(staticDir, standaloneStaticDir, { recursive: true, force: true });

console.log("Standalone package siap:");
console.log(`  ${join(standalone, "server.js")}`);
console.log(`  ${join(standalone, "public")}`);
console.log(`  ${standaloneStaticDir}`);
