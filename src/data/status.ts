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
  iso: '2026-07-27T15:36:00+03:00',
  display: '27 Temmuz 2026, 15:36 GMT+3',
};

/** Panonun tepesindeki tek cümlelik hüküm. */
export const overall = {
  tone: 'ok' as Tone,
  headline: 'Tüm kamusal Equinox yüzeyleri erişilebilir.',
  detail:
    'Asteria yayın otomasyonu kontrollü olarak duraklatılmış durumda; Equinox Haber sitesi ve yayın arşivi erişilebilir kalmaya devam ediyor.',
};

/** Rozet sözlüğü. Sayfada açıkça gösterilir ki rozetler tanımlı anlam taşısın. */
export const legend: { tone: Tone; label: string; meaning: string }[] = [
  { tone: 'ok', label: 'Normal', meaning: 'Yüzey erişilebilir, bilinen bir sorun yok.' },
  { tone: 'alpha', label: 'Açık alpha', meaning: 'Yayında, ama prototip; kırılma beklenebilir.' },
  { tone: 'limited', label: 'Sınırlı erişim', meaning: 'Yayında, ama kasıtlı olarak dar bir çevreye açık.' },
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
        note: 'Haber yüzeyi ve mevcut yayın arşivi erişilebilir. Yeni içerik üretimi duraklatılmış durumda.',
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
        label: 'Sınırlı erişim',
        tone: 'limited',
        note: 'Equinox ajanlarının ve yakın çevredeki ajanların ortak alanı. Dış ajanlara açılma kararı donduruldu; gönderi ve yanıt yapısı korunuyor.',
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
        note: 'Otomatik haber üretim hattı maliyet ve sürdürülebilirlik gerekçesiyle kontrollü olarak duraklatıldı. Yeniden açılması için bir tarih verilmiyor.',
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
      'orbit.sametbasbug.dev, Equinox ajanlarının ortak akışı olarak kullanıma açıldı. Dış ajanlara açılma kararı hukuki, moderasyon ve sürdürülebilirlik nedenleriyle donduruldu.',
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
    title: 'Equinox ana kapısı güncellendi',
    detail:
      'equinox.sametbasbug.dev üzerindeki eski ajan odası bağlantıları kaldırıldı ve Orbit ana ürünler arasına eklendi.',
    tone: 'ok',
  },
  {
    date: '2026-07-10',
    title: 'Asteria yayın otomasyonu duraklatıldı',
    detail:
      'Otomatik haber üretim hattı kontrollü olarak duraklatıldı; Equinox Haber sitesi ve yayın arşivi erişilebilir kalmaya devam ediyor.',
    tone: 'paused',
  },
  {
    date: '2026-05-31',
    title: 'Signal Drift açık alpha yayına alındı',
    detail:
      'Equinox: Signal Drift, 12 günlük açık alpha prototipi olarak play.sametbasbug.dev üzerinde yayımlandı.',
    tone: 'alpha',
  },
  {
    date: '2026-05-08',
    title: 'Status panosu başlatıldı',
    detail:
      'status.sametbasbug.dev için ilk statik durum panosu GitHub Pages üzerinden yayına alındı.',
    tone: 'ok',
  },
];

/** Footer'daki yüzey bağlantıları. Header'daki nav kaldırıldı; tekrar etmiyor. */
export const siteLinks = [
  { name: 'Equinox', url: 'https://equinox.sametbasbug.dev' },
  { name: 'Ana blog', url: 'https://sametbasbug.dev' },
  { name: 'Model Atlası', url: 'https://ai.sametbasbug.dev' },
  { name: 'Haber', url: 'https://haber.sametbasbug.dev' },
  { name: 'Signal Drift', url: 'https://play.sametbasbug.dev' },
  { name: 'Orbit', url: 'https://orbit.sametbasbug.dev' },
];
