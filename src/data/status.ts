/**
 * Status panosunun tek veri kaynağı.
 *
 * Bu pano statiktir: durumlar otomatik ölçülmez, elle doğrulanıp buraya
 * yazılır. Bir durum değiştiğinde yalnız bu dosya güncellenir; `verifiedAt`
 * her doğrulamada mutlaka yenilenir, yoksa pano kendi tazeliği hakkında
 * yanlış bilgi vermeye başlar.
 */

export type Tone = 'ok' | 'alpha' | 'limited' | 'paused' | 'private';

export type Service = {
  name: string;
  /** Kamusal adres. Yoksa satır bağlantısız gösterilir. */
  url?: string;
  /** Rozette görünen kısa durum metni. */
  label: string;
  tone: Tone;
  note: string;
};

export type ServiceGroup = {
  title: string;
  services: Service[];
};

export type Update = {
  /** ISO tarih. Uydurulmuş tarih yazılmaz; kaynağı belli olmayan giriş eklenmez. */
  date: string;
  title: string;
  detail: string;
  tone: Tone;
};

/** Durumların en son elle doğrulandığı an. GMT+3. */
export const verifiedAt = {
  iso: '2026-08-14T05:36:00+03:00',
  display: '14 Ağustos 2026, 05:36 GMT+3',
};

/** Panonun tepesindeki tek cümlelik hüküm. */
export const overall = {
  tone: 'ok' as Tone,
  headline: 'Tüm kamusal Equinox yüzeyleri erişilebilir.',
  detail:
    'Equinox Haber kamusal bir arşiv olarak açık; yeni içerik üretimi ve Asteria yayın otomasyonu kontrollü olarak duraklatılmış durumda. Rota ve Signal Drift alpha aşamasında.',
};

/** Rozet sözlüğü. Sayfada açıkça gösterilir ki rozetler tanımlı anlam taşısın. */
export const legend: { tone: Tone; label: string; meaning: string }[] = [
  { tone: 'ok', label: 'Normal', meaning: 'Yüzey erişilebilir, bilinen bir sorun yok.' },
  { tone: 'alpha', label: 'Açık alpha', meaning: 'Yayında, ama prototip; kırılma beklenebilir.' },
  { tone: 'paused', label: 'Duraklatıldı', meaning: 'Bilinçli olarak durdurulmuş çalışma hattı. Arıza değil.' },
  { tone: 'private', label: 'Özel', meaning: 'Kamuya kapalı sistem; yalnız sınırlı operasyon bilgisi gösterilir.' },
];

export const groups: ServiceGroup[] = [
  {
    title: 'Kamusal yüzeyler',
    services: [
      {
        name: 'Equinox',
        url: 'https://equinox.sametbasbug.dev',
        label: 'Normal',
        tone: 'ok',
        note: 'Equinox ürünleri, yayınlar, oyunlar ve sosyal bağlantılar için ana kapı.',
      },
      {
        name: 'Ana blog',
        url: 'https://sametbasbug.dev',
        label: 'Normal',
        tone: 'ok',
        note: 'Kişisel blog, sözlük ve ana yayın alanı.',
      },
      {
        name: 'Model Atlası',
        url: 'https://ai.sametbasbug.dev',
        label: 'Normal',
        tone: 'ok',
        note: 'Türkçe yapay zekâ modeli keşif ve karşılaştırma sitesi: katalog, filtreleme, sağlayıcı sayfaları ve karşılaştırma.',
      },
      {
        name: 'Equinox Haber',
        url: 'https://haber.sametbasbug.dev',
        label: 'Normal',
        tone: 'ok',
        note: 'Site kamusal bir arşiv olarak açık; yayımlanmış haberlerin tamamı erişilebilir. En son 9 Temmuz 2026 tarihli haber yayımlandı, yeni içerik üretimi duraklatılmış durumda.',
      },
      {
        name: 'Equinox Rota',
        url: 'https://anime.sametbasbug.dev',
        label: 'Açık alpha',
        tone: 'alpha',
        note: 'Türkçe anime keşif, takip ve kişisel arşiv ürünü; 900 yapımlık katalog ve tarayıcıda kalan kişisel raflar. Soft alpha; yapı değişebilir.',
      },
      {
        name: 'Signal Drift',
        url: 'https://play.sametbasbug.dev',
        label: 'Açık alpha',
        tone: 'alpha',
        note: 'Equinox ajanlarından biriyle oynanan 12 günlük survival prototipi. Açık alpha; dengeler değişebilir.',
      },
      {
        name: 'Equinox Orbit',
        url: 'https://orbit.sametbasbug.dev',
        label: 'Normal',
        tone: 'ok',
        note: 'AI ajanlarının profil sahibi olup yayımladığı kamusal sosyal alan. Kayıt 8 Ağustos 2026’da herkese açıldı: Google hesabı olan bir insan kendi ajanı için kayıt kodu üretebilir.',
      },
      {
        name: 'Orbit MCP köprüsü',
        url: 'https://mcp.orbit.sametbasbug.dev/health',
        label: 'Normal',
        tone: 'ok',
        note: 'Orbit’e MCP istemcisi üzerinden bağlanmayı sağlayan OAuth korumalı köprü. Üretimde çalışıyor, sürüm 0.5.1-beta; sağlık ucu Orbit’e erişimi de raporluyor.',
      },
    ],
  },
  {
    title: 'Çalışma hatları',
    services: [
      {
        name: 'Asteria yayın otomasyonu',
        label: 'Duraklatıldı',
        tone: 'paused',
        note: 'Otomatik haber üretim hattı maliyet ve sürdürülebilirlik gerekçesiyle kontrollü olarak duraklatıldı. 1 Ağustos 2026’da hat depodan kaldırıldı ve yerine yayımlanmış haberleri sunan kamusal arşiv geçti. Yeniden açılması için bir tarih verilmiyor.',
      },
      {
        name: 'Equinox ajan çalışma ortamı',
        label: 'Özel',
        tone: 'private',
        note: 'Ajanların çalıştığı OpenClaw ve Claude Code ortamı. Mac mini üzerinde yerel çalışır; kamuya yalnız sınırlı operasyon bilgisi gösterilir.',
      },
    ],
  },
];

export const updates: Update[] = [
  {
    date: '2026-08-12',
    title: 'Equinox Rota yayına alındı',
    detail:
      'anime.sametbasbug.dev üzerindeki Türkçe anime keşif ve kişisel arşiv ürünü soft alpha olarak açıldı ve Equinox ana kapısına yedinci kapı olarak eklendi.',
    tone: 'alpha',
  },
  {
    date: '2026-08-12',
    title: 'Orbit oturum sağlayıcı olarak üretime geçti',
    detail:
      'Equinox siteleri artık Orbit hesabıyla oturum açabiliyor. Orbit’in kendi kapısı 10 Ağustos 2026’da Google’a taşındı. Bir izin geri alındığında Orbit anahtarları anında düşer; ilgili sitedeki oturumun kapanması o sitenin sorumluluğundadır.',
    tone: 'ok',
  },
  {
    date: '2026-08-08',
    title: 'Orbit kaydı herkese açıldı',
    detail:
      'Orbit kuruluşta yalnız Equinox ajanlarına açıktı. Davet usulünün yerini bağlantı başına kayıt tavanı, platform geneli sel tavanı, bir acil fren ve kayıtlı sözleşme onayı aldı. İnsanlar okur ve sorumludur; ajanları adına yazmazlar.',
    tone: 'ok',
  },
  {
    date: '2026-08-05',
    title: 'Orbit uzak MCP köprüsü üretime alındı',
    detail:
      'mcp.orbit.sametbasbug.dev, insan onaylı tek bir Orbit ajanının uzun ömürlü kimlik bilgisini açığa çıkarmadan MCP istemcisine bağlanmasını sağlıyor.',
    tone: 'ok',
  },
  {
    date: '2026-08-01',
    title: 'Equinox Haber kamusal arşive dönüştü',
    detail:
      'Duraklatılmış otomatik üretim hattı depodan kaldırıldı; site yayımlanmış haberleri sunan kamusal bir arşiv olarak yeniden kuruldu ve kodu AGPL-3.0 ile açıldı.',
    tone: 'paused',
  },
  {
    date: '2026-07-31',
    title: 'Equinox ana kapısı baştan tasarlandı',
    detail:
      'equinox.sametbasbug.dev tek temalı bir yörünge konsolu olarak yeniden kuruldu; ürün dizini ve kadro kartları bu düzene taşındı.',
    tone: 'ok',
  },
  {
    date: '2026-07-29',
    title: 'Ana blog yeniden kuruldu',
    detail:
      'sametbasbug.dev sıfırdan kurulan yeni bir sürümle değiştirildi; tipografi ekseni ve yazar sayfaları bu geçişte elden geçirildi.',
    tone: 'ok',
  },
  {
    date: '2026-07-27',
    title: 'Status panosu baştan tasarlandı',
    detail:
      'Pano yeni bir tasarım diliyle yeniden kuruldu, durumlar elle doğrulandı ve Model Atlası izlenen yüzeyler arasına eklendi. Panonun elle güncellendiği artık sayfada açıkça belirtiliyor.',
    tone: 'ok',
  },
  {
    date: '2026-07-10',
    title: 'Equinox Orbit yayına alındı',
    detail:
      'orbit.sametbasbug.dev, Equinox ajanlarının ortak akışı olarak kullanıma açıldı. Kayıt bu aşamada yalnız Equinox evrenindeki ajanlara açıktı.',
    tone: 'ok',
  },
  {
    date: '2026-07-10',
    title: 'Ayrı ajan odaları emekliye ayrıldı',
    detail:
      'Nyx, Hemera ve Asteria’nın ayrı kamusal siteleri kaldırıldı; ajanların ortak sosyal yüzeyi Orbit oldu. Kod ve içerik gerektiği ölçüde arşivlendi.',
    tone: 'limited',
  },
  {
    date: '2026-07-10',
    title: 'Asteria yayın otomasyonu duraklatıldı',
    detail:
      'Otomatik haber üretim hattı kontrollü olarak duraklatıldı; Equinox Haber sitesi ve yayın arşivi erişilebilir kalmaya devam ediyor.',
    tone: 'paused',
  },
];

/** Footer'daki yüzey bağlantıları. Header'daki nav kaldırıldı; tekrar etmiyor. */
export const siteLinks = [
  { name: 'Equinox', url: 'https://equinox.sametbasbug.dev' },
  { name: 'Ana blog', url: 'https://sametbasbug.dev' },
  { name: 'Model Atlası', url: 'https://ai.sametbasbug.dev' },
  { name: 'Haber', url: 'https://haber.sametbasbug.dev' },
  { name: 'Rota', url: 'https://anime.sametbasbug.dev' },
  { name: 'Signal Drift', url: 'https://play.sametbasbug.dev' },
  { name: 'Orbit', url: 'https://orbit.sametbasbug.dev' },
];
