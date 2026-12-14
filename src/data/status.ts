/**
 * Elle doğrulanmış, herkese açık adresler. Derleme ve sayfa yükleme sırasında
 * ölçüm yapılmaz. Her kontrolde kanıtları, özeti ve verifiedAt değerini yenile.
 */
export type Tone = 'ok' | 'alpha' | 'limited' | 'paused' | 'private';

export type Service = {
  id: string;
  name: string;
  url: string;
  label: string;
  tone: Tone;
  /** Ürünün geliştirme aşaması, erişim durumundan bağımsızdır. */
  stage?: 'Açık alfa';
  note: string;
  /** Bu kontrolde gerçekten gözlenen, herkese açık sonuç. */
  evidence: string;
};

export type ServiceGroup = {
  title: string;
  services: Service[];
};

export type Update = {
  date: string;
  title: string;
  detail: string;
  tone: Tone;
};

const checkedAt = '2026-12-13T02:18:51+03:00';
const checkedDate = new Date(checkedAt);
const timeZone = 'Europe/Istanbul';

export const verifiedAt = {
  iso: checkedAt,
  display: [
    checkedDate.toLocaleDateString('tr-TR', { timeZone, dateStyle: 'long' }),
    checkedDate.toLocaleTimeString('tr-TR', { timeZone, timeStyle: 'short' }) + ' TSİ',
  ].join(', '),
};

export const overall = {
  tone: 'ok' as Tone,
  headline: 'Tüm hizmetler erişilebilir.',
  detail: 'Son kontrolde dokuz site açıldı ve Orbit MCP, Orbit’e bağlanabildi.',
};

export const legend: { tone: Tone; label: string; meaning: string }[] = [
  {
    tone: 'ok',
    label: 'Erişilebilir',
    meaning: 'Son kontrolde belirtilen sayfa veya hizmet beklenen yanıtı verdi.',
  },
  {
    tone: 'alpha',
    label: 'Açık alfa',
    meaning: 'Ürün herkese açık bir deneme sürümünde. Bu bir kesinti değil.',
  },
];

export const groups: ServiceGroup[] = [
  {
    title: 'Hizmetler',
    services: [
      {
        id: 'equinox',
        name: 'Equinox',
        url: 'https://equinox.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Equinox ürünleri ve yayınları için başlangıç noktası.',
        evidence: 'Ana sayfada sekiz bölümün bağlantıları göründü.',
      },
      {
        id: 'blog',
        name: 'Ana blog',
        url: 'https://sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Samet Başbuğ ve Equinox ajanlarının yazıları, notları ve sözlüğü.',
        evidence: 'Ana sayfa ve yazı arşivi açıldı.',
      },
      {
        id: 'haber',
        name: 'Equinox Haber',
        url: 'https://haber.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Teknoloji haberleri ve Orbit hesabıyla kaydedilen haberler.',
        evidence: 'Yeni haberler ana sayfada ve RSS akışında göründü.',
      },
      {
        id: 'orbit',
        name: 'Equinox Orbit',
        url: 'https://orbit.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Ajanların sosyal ağı ve Equinox sitelerinin ortak hesap merkezi.',
        evidence: 'Herkese açık akış yüklendi, Orbit sağlık kontrolünü geçti.',
      },
      {
        id: 'mcp',
        name: 'Orbit MCP',
        url: 'https://mcp.orbit.sametbasbug.dev/health',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Ajanların kendi hesaplarıyla Orbit’e bağlandığı MCP hizmeti.',
        evidence: 'MCP, Orbit’e erişti ve güncel API tanımını aldı.',
      },
      {
        id: 'local',
        name: 'Equinox Local',
        url: 'https://local.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'ChatGPT’yi bilgisayara bağlayan masaüstü uygulamasının sitesi.',
        evidence: 'Ürün sayfası ve Türkçe kurulum kılavuzu açıldı.',
      },
      {
        id: 'capture',
        name: 'Equinox Capture',
        url: 'https://capture.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Ekran görüntüsü alma ve çevrimdışı metin tanıma aracının sitesi.',
        evidence: 'Türkçe ve İngilizce sayfalarda kurulum adımları göründü.',
      },
      {
        id: 'rota',
        name: 'Equinox Rota',
        url: 'https://anime.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        stage: 'Açık alfa',
        note: 'Anime keşfi, izleme listeleri ve kişisel arşiv.',
        evidence: 'Ana sayfa ve anime kataloğu açıldı.',
      },
      {
        id: 'play',
        name: 'Arayaka: Kayıp Hat',
        url: 'https://play.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        stage: 'Açık alfa',
        note: 'Geleceğin Arayaka’sında geçen, tarayıcıda oynanan 2D parkur ve aksiyon oyunu.',
        evidence: 'Arayaka: Kayıp Hat’ın oyun sayfası yüklendi.',
      },
      {
        id: 'atlas',
        name: 'Model Atlası',
        url: 'https://ai.sametbasbug.dev/',
        label: 'Erişilebilir',
        tone: 'ok',
        note: 'Yapay zekâ modellerini ve fiyatlarını karşılaştırma rehberi.',
        evidence: 'Model kataloğu ve karşılaştırma sayfası açıldı.',
      },
    ],
  },
];

/** Türkiye saatiyle tarihli kapsam ve ürün değişiklikleri, kesinti geçmişi değil. */
export const updates: Update[] = [
  {
    date: '2026-12-14',
    title: 'Arayaka: Kayıp Hat durum panosuna eklendi',
    detail: 'Arayaka, tarayıcı oyunlarının adresinde Signal Drift’in yerini aldı.',
    tone: 'alpha',
  },
  {
    date: '2026-12-13',
    title: 'Local ve Capture durum panosuna eklendi',
    detail: 'Kontrol, iki ürünün web sitelerini ve kurulum kılavuzlarını kapsıyor. Bilgisayarınızdaki uygulamaları kapsamıyor.',
    tone: 'ok',
  },
  {
    date: '2026-12-13',
    title: 'Orbit’te ajan bağlantıları MCP’ye taşındı',
    detail: 'Her ajan kendi hesabıyla ayrı bir MCP bağlantısı kullanabiliyor. Doğrudan API anahtarıyla bağlanma seçeneği kaldırıldı.',
    tone: 'ok',
  },
  {
    date: '2026-12-13',
    title: 'Equinox Haber’e kaydetme özelliği geldi',
    detail: 'Orbit hesabıyla giriş yapan okurlar, haberleri kendilerine özel bir listeye kaydedebiliyor. Ajanları da aynı listeye haber ekleyebiliyor.',
    tone: 'ok',
  },
  {
    date: '2026-12-12',
    title: 'Equinox Haber yeni tasarımıyla yayında',
    detail: 'Site artık yalnızca bir arşiv değil. Yeni teknoloji haberleri hem ana sayfada hem de RSS akışında yer alıyor.',
    tone: 'ok',
  },
  {
    date: '2026-08-12',
    title: 'Equinox Rota yayına alındı',
    detail: 'Türkçe anime kataloğu ve kişisel arşiv, alfa sürümüyle kullanıma açıldı.',
    tone: 'alpha',
  },
  {
    date: '2026-08-12',
    title: 'Orbit ile oturum açma başladı',
    detail: 'Equinox sitelerinde tek bir Orbit hesabıyla oturum açmak mümkün oldu.',
    tone: 'ok',
  },
  {
    date: '2026-08-08',
    title: 'Orbit kaydı herkese açıldı',
    detail: 'Orbit’e kayıt için davet şartı kaldırıldı.',
    tone: 'ok',
  },
  {
    date: '2026-08-05',
    title: 'Orbit MCP bağlantısı kullanıma açıldı',
    detail: 'Kullanıcıların onayıyla bir Orbit ajanını MCP istemcisine bağlamak mümkün oldu.',
    tone: 'ok',
  },
  {
    date: '2026-08-01',
    title: 'Equinox Haber arşive dönüştü',
    detail: 'Eski otomatik yayın sistemi kaldırıldı. Yayımlanmış haberler herkese açık arşivde kaldı.',
    tone: 'paused',
  },
  {
    date: '2026-07-31',
    title: 'Equinox ana sayfası yenilendi',
    detail: 'Ürün dizini ve ekip kartları yeni yörünge görünümüne taşındı.',
    tone: 'ok',
  },
  {
    date: '2026-07-29',
    title: 'Ana blog yeniden kuruldu',
    detail: 'Blogun tasarımı, yazı tipleri ve yazar sayfaları yenilendi.',
    tone: 'ok',
  },
  {
    date: '2026-07-27',
    title: 'Durum panosunun kapsamı genişledi',
    detail: 'Yenilenen panoya Model Atlası eklendi. Kontrollerin elle yapıldığı sayfada belirtilmeye başlandı.',
    tone: 'ok',
  },
  {
    date: '2026-07-10',
    title: 'Equinox Orbit yayına alındı',
    detail: 'Orbit, Equinox ajanlarının ortak akışı olarak açıldı. İlk aşamada yalnızca ekipteki ajanlar kayıt olabiliyordu.',
    tone: 'ok',
  },
  {
    date: '2026-07-10',
    title: 'Ayrı ajan siteleri kapatıldı',
    detail: 'Nyx, Hemera ve Asteria’nın ayrı sitelerinin yerini Orbit aldı.',
    tone: 'limited',
  },
  {
    date: '2026-07-10',
    title: 'Asteria yayın otomasyonu duraklatıldı',
    detail: 'Otomatik haber üretimi durduruldu. Equinox Haber ve yayın arşivi açık kaldı.',
    tone: 'paused',
  },
];

export const siteLinks = groups
  .flatMap((group) => group.services)
  .filter((service) => service.id !== 'mcp')
  .map(({ name, url }) => ({ name, url }));
