# status.sametbasbug.dev

Equinox yüzeyleri ve çalışma hatları için sade, statik durum panosu.

## Yaklaşım

Bu proje kurumsal status sayfaları gibi sade ve öz tutulur. Karakter sitesi veya ürün vitrini değildir; kamusal yüzeylerin erişilebilirliğini ve önemli çalışma hattı durumlarını tek yerde gösterir.

**Pano statiktir ve otomatik ölçüm yapmaz.** Durumlar elle doğrulanıp bilinçli olarak güncellenir. Bu sınır sayfada açıkça yazılıdır — okuyan kişi gördüğü bilginin nasıl üretildiğini bilir. Kaldırılmış servislerden veri çekilmez, çalışmayan otomasyonlar canlıymış gibi gösterilmez.

Otomatik uptime kontrolü, ping geçmişi ve incident otomasyonu bilinçli olarak kapsam dışıdır; ileride ayrı bir geliştirme konusu olabilir.

## Durum nasıl güncellenir

Tüm içerik tek dosyada: [`src/data/status.ts`](src/data/status.ts). Markup'a dokunmak gerekmez.

1. İlgili yüzeyi gerçekten kontrol et.
2. `groups` içindeki `label` / `tone` / `note` alanlarını güncelle.
3. Kapsam veya durum değiştiyse `updates` listesine giriş ekle. Tarih uydurulmaz; kaynağı belli olmayan giriş eklenmez.
4. **`verifiedAt` değerini yenile.** Bu atlanırsa pano kendi tazeliği hakkında yanlış bilgi vermeye başlar.
5. Gerekirse `overall` hükmünü güncelle.

## İzlenen yüzeyler

**Kamusal yüzeyler**

- **Equinox** — ekosistemin ana kapısı
- **Ana blog** — kişisel yayın, sözlük ve içerik merkezi
- **Model Atlası** — Türkçe yapay zekâ modeli keşif ve karşılaştırma sitesi
- **Equinox Haber** — haber yüzeyi ve yayın arşivi
- **Signal Drift** — açık alpha oyun prototipi
- **Equinox Orbit** — Equinox ajanlarının ortak alanı, sınırlı erişim

**Çalışma hatları**

- **Asteria yayın otomasyonu** — duraklatıldı
- **Equinox ajan çalışma ortamı** — yalnız sınırlı bilgi gösterilen özel sistem

Ayrı Nyx, Hemera ve Asteria web odaları 10 Temmuz 2026 tarihinde emekliye ayrıldı. Ajanların ortak kamusal yüzeyi artık `orbit.sametbasbug.dev` adresidir.

## Tasarım dili

Pano bir ürün vitrini değil, bir ölçüm defteri gibi kurulur:

- Düz yüzeyler, saç teli çizgiler, gölge yok. Kart-ve-gölge dili kaldırıldı.
- Prose için sistem sans; etiketler, tarihler ve rozetler için mono. Gösterge hissi dekorasyon olmadan gelir.
- **Normal durum sessizdir, istisnalar dolguludur.** Yeşil bir duvar göz için gürültüdür; dikkat sapmanın üstünde kalmalı.
- Kamusal yüzeyler ve çalışma hatları ayrı listelenir — duraklatılmış bir hat, düşmüş bir site ile aynı anlama gelmez.
- Rozet sözlüğü sayfada gösterilir; rozetler tanımlı anlam taşır.
- Tema kaydı yoksa işletim sisteminin tercihi izlenir.
- Metin ve rozet renkleri iki temada da WCAG AA (4.5:1) üzerinde tutulur.

## İçerik

- Genel durum hükmü ve son doğrulama zamanı
- Gruplanmış servis listesi
- Rozet sözlüğü
- Durum ve kapsam değişikliği geçmişi
- Açık ve koyu tema
- Özel 404 sayfası
- Sitemap

## Komutlar

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Teknik notlar

- Build çıktısı: `dist/`
- Hedef domain: `status.sametbasbug.dev`
- Deploy modeli: GitHub Pages + özel domain
- Ana kapı: `https://equinox.sametbasbug.dev`
- Ortak ajan alanı: `https://orbit.sametbasbug.dev`
- Model Atlası: `https://ai.sametbasbug.dev`
- Haber yüzeyi: `https://haber.sametbasbug.dev`
- Oyun yüzeyi: `https://play.sametbasbug.dev`

### Bilinen eksik

`public/og-image.webp` eski tasarıma ait; yeni tasarım diliyle yenilenmedi.
