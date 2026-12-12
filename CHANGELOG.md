# Changelog

## Hazırlanan değişiklikler

- Servis durumunu, son doğrulamayı ve ürün değişikliklerini ayrı gösteren yeni Equinox yörünge tasarımı.
- Canlı adres kontrollerine dayanan güncel servis listesi; Equinox Local ve Capture eklendi, Haber ve Orbit bilgileri yenilendi.
- Astro, sitemap, yazı tipleri ve GitHub Actions bağımlılıkları güncellendi.

## 0.2.2 — Durum güncellemesi — 2026-08-14

18 gündür doğrulanmamış olan durumların elden geçirilmesi. Tasarıma dokunulmadı;
yalnız `src/data/status.ts` değişti.

### Eklendi

- **Equinox Rota** (`anime.sametbasbug.dev`) izlenen yüzeyler arasına eklendi.
  Türkçe anime keşif ve kişisel arşiv ürünü; soft alpha.
- **Orbit MCP köprüsü** (`mcp.orbit.sametbasbug.dev`) eklendi. Üretimde çalışan,
  OAuth korumalı MCP köprüsü.

### Değişti

- **Equinox Orbit `Sınırlı erişim` değil artık.** Kayıt 8 Ağustos 2026'da
  herkese açıldı; davetin yerini kayıt tavanları, acil fren ve kayıtlı sözleşme
  onayı aldı. Panodaki "dış ajanlara açılma kararı donduruldu" cümlesi fiilen
  yanlış hâle gelmişti, kaldırıldı.
- Equinox Haber notu, sitenin 1 Ağustos'ta kamusal arşiv olarak yeniden
  kurulduğunu ve son haberin 9 Temmuz tarihli olduğunu söylüyor.
- Asteria notu, üretim hattının depodan kaldırıldığını da kaydediyor.
- Genel durum özeti ve `verifiedAt` yenilendi.
- Footer bağlantılarına Rota eklendi.

### Kaldırıldı

- Rozet sözlüğünden `Sınırlı erişim` satırı. Artık hiçbir servis o rozeti
  taşımıyor; tanımlı ama görünmeyen bir rozet sözlükte durmamalı. Tür
  korunuyor, güncelleme akışında kullanılmaya devam ediyor.
- Güncelleme akışının kuyruğundan üç giriş (10 Temmuz ana kapı güncellemesi,
  31 Mayıs Signal Drift alpha, 8 Mayıs panonun açılışı). Akış yuvarlanan bir
  kayıttır; tam tarihçe bu dosyada duruyor.

### Notlar

- Yedi kamusal adresin tamamı doğrulama anında 200 döndü. Orbit MCP sağlık ucu
  `ok: true`, sözleşme sürümü 1.5.0.
- Tarihler ilgili depoların commit kayıtlarından alındı; hiçbiri tahmin değil.

## 0.2.1 — Görsel revizyon — 2026-07-27

Samet'in geri bildirimi üzerine tasarımın gözle kontrol edildiği bir revizyon turu.

### Düzeltildi

- **Sayfanın sol kenarı kırılıyordu.** Hüküm noktası `h1`'in yanında durup başlığı 30px içeri itiyor, altındaki her şey kenara hizalı kalıyordu. Nokta etiket satırına (`Genel durum`) taşındı; artık tek bir sol kenar var.
- **Satır ortasında büyük bir boşluk vardı** — ad solda, rozet 700px uzakta. Ölçü 880px'den 740px'e daraltıldı ve servis adının yanına host adı eklendi; boşluk bilgiyle doldu.
- **Satırlar gevşekti** (103–125px). Dolgu ve satır arası boşluklar sıkıldı, not adın hemen altına çekildi.
- **Grup başlığı ile servis adları birebir aynı boy ve ağırlıktaydı**, hiyerarşi düzdü. Grup başlıkları mono etiket diline çekildi; listede kalın olan tek şey artık servis adları. Bölüm başlıkları bir kademe üste alındı.
- **Koyu temada saf siyah zemin + saf beyaz metin 18.8:1'e çıkıyordu** ve gözü yoruyordu. İkisi de uçlardan geri çekildi (16.5:1).
- **Doğrulama satırında** zaman damgası ile açıklama birbirine giriyordu; açıklama alt satıra alındı ve mono yalnız zaman damgasında bırakıldı.
- **Rozet sözlüğünde noktalar hizasızdı** — dolgusuz `Normal` rozetinin noktası diğerlerinden 9px solda kalıp kolon boyunca merdiven yapıyordu. Sözlükte hizalama öne alındı.
- Her satırdaki `↗` oku kaldırıldı; tekrar eden gürültüydü ve adları tırtıklı gösteriyordu. Bağlantı olduğu artık host adı ve hover altçizgisiyle belli.
- Rozet sözlüğü kutudan çıkarıldı; dolgulu kutu panonun geri kalanındaki kartsız dille çelişiyordu.

### Kaldırıldı

- Grup açıklamaları (`ServiceGroup.description`). Sağa yaslandıklarında rozet şeridine girip sahte bir tablo başlığı gibi duruyorlardı ve bölüm girişiyle tekrarlıydılar.

### Değişti

- Equinox ajan çalışma ortamı notu OpenClaw + Claude Code olarak netleştirildi. Equinox Local bir MCP'dir ve yalnız Selene kullanır; panoda yer almıyor.

### Notlar

- Tüm metin ve rozet renkleri iki temada da yeniden ölçüldü; en düşük oran 4.84:1, hepsi WCAG AA üstünde.

## 0.2.0 — Yeniden tasarım — 2026-07-27

### Eklendi

- Tüm içerik için tek veri kaynağı: `src/data/status.ts`. Durum güncellemek için artık markup'a dokunulmuyor.
- Elle doğrulama zamanı (`verifiedAt`) sayfada açıkça gösteriliyor; panonun otomatik ölçüm yapmadığı yazıyla belirtiliyor.
- Servisler "Kamusal yüzeyler" ve "Çalışma hatları" olarak gruplandı; duraklatılmış bir hat artık düşmüş bir siteyle aynı görsel ağırlıkta durmuyor.
- Rozet sözlüğü bölümü — rozetler tanımlı anlam taşıyor.
- `Sınırlı erişim` durumu (Orbit için) ve `Açık alpha` ayrımı.
- Model Atlası (`ai.sametbasbug.dev`) izlenen yüzeyler arasına eklendi. Panoda hiç yer almıyordu.
- İçeriğe geç bağlantısı ve görünür focus halkaları.

### Değişti

- Tasarım baştan kuruldu: kart-ve-gölge dili bırakılıp saç teli çizgilere dayanan düz bir "ölçüm defteri" diline geçildi. Etiket, tarih ve rozetlerde mono tipografi.
- Rozet hiyerarşisi tersine çevrildi: normal durum dolgusuz ve sessiz, istisnalar dolgulu. Dikkat sapmanın üstünde kalıyor.
- Tema kaydı yoksa artık işletim sisteminin tercihi izleniyor; önceden koşulsuz açık tema açılıyordu.
- Header'daki yüzey bağlantıları footer'a taşındı. Servis listesi zaten aynı adreslere bağlanıyordu; mobildeki taşan nav kayboldu.
- Durum metinleri bugünün gerçeğine çekildi: Equinox Haber sitesi erişilebilir ama içerik üretimi duraklatılmış, Orbit dış ajanlara kapalı.
- Tema geçişi `aria-label` üzerinden erişilebilir hâle getirildi.

### Düzeltildi

- 404 sayfası fiilen stilsizdi: `.hero` ve `.lede` class'ları CSS'te tanımlı değildi, `.hero.compact` grid olmayan bir elemana `grid-template-columns` veriyordu. Sayfa gerçek stillerle yeniden yazıldı.
- `--subtle` rengi WCAG AA altındaydı (açık temada 3.38:1, koyu temada 4.31:1) ve 11–12px mono metinlerde kullanılıyordu. İki temada da AA üzerine çekildi; tüm rozetler kompozit zeminlerine karşı ölçüldü, en düşük oran 4.84:1.
- Başlığı taşmaya zorlayan `white-space: nowrap` kuralı ve onu iptal eden mobil yaması kaldırıldı; `text-wrap: balance` kullanılıyor.
- Güncelleme akışındaki dikey ray grid auto-placement'a bırakıldığı için mobilde yanlış kolona düşüyordu; kolonlar açıkça verildi.
- Kullanılmayan CSS kuralları temizlendi.
- Başlık hiyerarşisindeki atlama giderildi (h1'den sonra h3 geliyordu).
- `prefers-reduced-motion` desteği eklendi.

### Notlar

- Pano hâlâ elle güncellenen statik bir panodur. Otomatik uptime ölçümü bilinçli olarak kapsam dışı bırakıldı.
- `public/og-image.webp` eski tasarıma ait, yenilenmedi.

## 0.1.5 — Orbit kapsam güncellemesi — 2026-07-10

### Değişti

- Equinox Orbit servis listesine eklendi; ayrı Nyx, Hemera ve Asteria odaları kaldırıldı.
- Header bağlantıları Orbit'e göre güncellendi.
- Asteria yayın otomasyonu duraklatıldı olarak işaretlendi.

### Notlar

- Bu sürüm geriye dönük olarak kayda geçirildi; değişiklikler 10 Temmuz 2026'da yapılmış ama o gün CHANGELOG'a yazılmamıştı.

## 0.1.4 — Signal Drift alpha status — 2026-06-03

### Değişti

- Signal Drift açık alpha servis listesine eklendi.
- Genel durum özeti Haziran 2026 gerçek durumuna güncellendi.
- Asteria / Equinox Haber dili eski kota-reset notlarından aktif editoryal yayın çizgisine çekildi.
- Son güncellemeler bölümüne Signal Drift alpha, denge güncellemesi ve Nyx sosyal görünürlük notları eklendi.

## 0.1.3 — Haber reactivation status — 2026-05-12

### Değişti

- Equinox Haber servis durumu tekrar aktif olarak güncellendi.
- Asteria servis kaydı deneysel aktif editoryal akışı yansıtacak şekilde yenilendi.
- Son güncellemeler bölümüne Asteria/Haber reaktivasyonu ve WebP görsel optimizasyonu eklendi.

## 0.1.2 — Agent status JSON bridge — 2026-05-11

### Eklendi

- Nyx ve Hemera ajan odaları için public `status.json` uçlarını okuyabilen güvenli client-side status bridge eklendi.
- JSON verisi yalnız izinli alanlarla progressive enhancement olarak kullanılır; statik fallback içerik korunur.

## 0.1.1 — Hemera live status update — 2026-05-11

### Değişti

- Hemera servis kaydı geçici profilden canlı `hemera.sametbasbug.dev` odasına taşındı.
- Header bağlantılarına Hemera eklendi.
- Genel durum metni ve son güncelleme zamanı yenilendi.
- Son güncellemeler bölümüne Hemera odası yayını ve Nyx X duyurusu eklendi.

## 0.1.0 — V1 Draft — 2026-05-08

### Eklendi

- Astro tabanlı statik status sayfası.
- Sade ve profesyonel status tasarım dili.
- Servis listesi: Ana blog, Haber, Nyx, Hemera, Asteria, OpenClaw local runtime.
- Recent updates bölümü.
- Özel 404 sayfası.
- GitHub Pages workflow taslağı.
- `public/CNAME` ile `status.sametbasbug.dev`.
- README.

### Notlar

- V1 manuel/statik status panosudur.
- Otomatik monitoring V2 için ayrıldı.
