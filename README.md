# Equinox Status

[status.sametbasbug.dev](https://status.sametbasbug.dev/) Equinox’un kamusal siteleri ve bağlantı servisleri için bir durum panosudur. Ana sayfadaki yörünge, listedeki gerçek servislerin bir dizinidir; telemetri grafiği değildir.

## Durum bilgisinin kapsamı

Pano canlı uptime ölçmez. Gösterilen tarih, adreslerin son doğrulama anıdır. Bir sitenin açılması tüm özelliklerinin çalıştığı anlamına gelmez. Yapılan kontrol, ilgili servis satırında yazılıdır. Açık alfa etiketi ürünün aşamasını gösterir, erişim hatası değildir. Geçmiş bölümündeki kayıtlar ürün veya kapsam değişiklikleridir; otomatik incident geçmişi değildir.

Veri ve doğrulama zamanı [`src/data/status.ts`](src/data/status.ts) içinde tutulur:

1. Kamusal adresi aç. Belirli bir sağlık kontrolü yapıldıysa neyi kanıtladığını not et.
2. Yalnız doğruladığın servisin notunu, kanıtını ve gerekiyorsa durumunu değiştir.
3. Genel özeti ve son doğrulama anını aynı değişiklikte güncelle. Yeni tarih eklerken gerçek kayıt kullan.
4. Ortak veya kişisel bilgisayar adreslerini, özel uçları ve kimlik bilgilerini ekleme.

## Yerel geliştirme

Node.js 26 ve npm:

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Astro statik çıktısı `dist/` dizinine gelir. `main` dalına alınan değişiklikler mevcut GitHub Pages iş akışıyla `status.sametbasbug.dev` adresine dağıtılır.
