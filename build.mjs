// Kullanım: node build.mjs
// src/layout.html + src/pages/*.html + src/site.json -> kök dizindeki .html dosyaları
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const site = JSON.parse(read("src/site.json"));
const layout = read("src/layout.html");

const link = (m, page, cls) =>
  `<a href="${m.dosya}"${cls ? ` class="${cls}"` : ""}${m.dosya === page ? ' aria-current="page"' : ""}>${esc(m.ad)}</a>`;

for (const file of readdirSync(join(root, "src/pages")).filter((f) => f.endsWith(".html"))) {
  const raw = read(`src/pages/${file}`);
  // Her sayfa şu satırla başlar: <!-- {"baslik": "...", "aciklama": "..."} -->
  const head = raw.match(/^<!--\s*(\{.*?\})\s*-->\n/s);
  if (!head) throw new Error(`${file}: başlık bilgisi eksik`);
  const meta = JSON.parse(head[1]);

  const vars = {
    baslik: esc(meta.baslik),
    aciklama: esc(meta.aciklama),
    robots: site.taslak ? '<meta name="robots" content="noindex" />' : "",
    menu: site.menu.map((m) => link(m, file, m.buton ? "nav__cta" : "")).join("\n          "),
    altmenu: site.menu.map((m) => `<li>${link(m, file)}</li>`).join("\n            "),
    icerik: raw.slice(head[0].length).trim(),
    marka: esc(site.marka),
    whatsapp: site.whatsapp,
    telefonYazi: site.telefonYazi,
    eposta: site.eposta,
    sehir: esc(site.sehir),
    yil: String(new Date().getFullYear()),
  };
  // İki geçiş: sayfa içeriği de {{whatsapp}} gibi alanları kullanabilir.
  const fill = (t) =>
    t.replace(/\{\{(\w+)\}\}/g, (_, k) => {
      if (!(k in vars)) throw new Error(`${file}: bilinmeyen alan {{${k}}}`);
      return vars[k];
    });
  writeFileSync(join(root, file), fill(fill(layout)));
  console.log("yazıldı:", file);
}
