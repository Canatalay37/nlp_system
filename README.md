# Yüksel Uçan web sitesi

Statik site. Kök dizindeki `.html` dosyaları üretilir, elle düzenlenmez.

```bash
node build.mjs
```

- `src/site.json`: menü, telefon, e-posta. Yayına çıkarken `"taslak": false` yapın; `true` iken arama motorları siteyi dizine eklemez.
- `src/pages/`: sayfa içerikleri. Her menü için bir dosya.
- `src/layout.html`: ortak üst bar ve alt bölüm.
- `assets/`: stil, JavaScript ve fontlar.

Bekleyen metinler `todo` sınıfıyla işaretlidir: `grep -rn 'todo' src/pages`
Bekleyen fotoğraflar `.photo` kutularıdır: içindeki `<span>` yerine `<img src="assets/foto/..." alt="...">` konur.
