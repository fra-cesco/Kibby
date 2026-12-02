// Copia l'app web (../index.html e le icone) nella cartella www usata da Capacitor.
// Nell'app nativa il service worker non serve: index.html lo registra solo su *.github.io.
import { mkdirSync, copyFileSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, "..", "..");
const www = join(here, "..", "www");

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of ["index.html", "manifest.json", "privacy.html", "icon-180.png", "icon-192.png", "icon-512.png"]) {
  const src = join(app, f);
  if (existsSync(src)) copyFileSync(src, join(www, f));
}
console.log("www pronta:", www);
