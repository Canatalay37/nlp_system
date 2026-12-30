# Yaşam Koçu Web Sitesi: Tasarım

Durum: Tasarım onaylandı, menü 2026-12-30 tarihinde geldi (`src/site.json`). Site iskeleti kuruldu; metinler ve fotoğraflar bekleniyor.

## Amaç
Ziyaretçinin koça güvenip ilk görüşme için WhatsApp'tan yazması (varsayım, site sahibi itiraz etmedi).

## Site sahibinin istekleri
- Mevcut `index.html` taslağının üzerine devam edilecek, sonuç yeni nesil bir site olacak.
- https://www.vanessamarielifecoach.com/blog sitesine benzeyecek.
- Üstte menü barı olacak. Menü adlarını ve içeriklerini site sahibi verecek.
- Fotoğraf ve metinler site sahibinden gelecek.

## Yaklaşımlar
1. **Çok sayfalı statik site (seçildi):** hızlı, ucuz, bakımsız. Yazı eklemek için dosya düzenlemek gerekir.
2. Yönetim panelli ASP.NET Core: koç içerikleri kendisi güncelleyecekse anlamlı; sunucu ve bakım ister. İleride eklenebilir.
3. Tek uzun sayfa: örnek siteye ve menü yapısına uymuyor.

## Tasarım
- **Üst bar:** adaçayı zemin; solda logo, ortada menüler (alt menüler açılır), sağda WhatsApp'a giden yuvarlak hatlı buton ve sosyal medya ikonları. Kaydırınca incelir, üstte sabit kalır. İdeal: 5-6 ana menü.
- **Sayfalar:** her menünün kendi sayfası var.
- **Ana sayfa:** fotoğraflı açılış, tanıtım bandı, faydalar, danışan yorumları, "Merhaba, ben…", hizmetler, blog. Örnek siteden kısa. Bölümler arasında renkli söz bantları.
- **Blog:** solda fotoğraf, sağda bej kutuda tarih, başlık ve özet; altta koçun kısa tanıtımı. Her yazının ayrı sayfası var.
- **İletişim:** form, mesajı hazır yazılmış halde WhatsApp'ta açar.
- **Renkler:** taslaktaki adaçayı, gül kurusu, krem ve kahve. Metinler WCAG AA kontrastını sağlar.
- **Hareket:** yumuşak geçişler; `prefers-reduced-motion` seçiliyse kapalı.
- **Telefon:** tam ekran menü, altta sabit WhatsApp butonu.
- **Altyapı:** sade HTML, CSS, JavaScript; arama motoru ve paylaşım etiketleri.

## Yapılmayacaklar
- Örnek sitenin metin, fotoğraf veya logosunu kopyalamak.
- Uydurma danışan yorumu, sertifika veya biyografi yayınlamak.
- Mağaza, sepet, e-posta bülteni, üyelik, yönetim paneli.

## Site sahibinden beklenenler
- Menü ve alt menü adları, sayfa metinleri
- Koçun adı, kısa hikâyesi, portresi
- Varsa logo, sertifikalar, izinli danışan yorumları, sosyal medya adresleri
- `info@yasamkocu.com` adresinin ve taslaktaki telefonun doğruluğu
- İlk görüşmenin ücretsiz olup olmadığı

## Uygulayana bırakılanlar
Yazı tipleri, boşluklar, dosya düzeni, ortak bar ve alt bölümün sayfalar arasında nasıl paylaşılacağı.
