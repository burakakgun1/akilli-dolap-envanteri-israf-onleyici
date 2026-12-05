# TazeKal AI

![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-Not_licensed-lightgrey)

**TazeKal AI**, evdeki malzemeleri ve son tüketim tarihlerini takip etmeye; önce tüketilmesi gereken ürünleri öne çıkarıp uygun tariflerle gıda israfını azaltmaya yardımcı olan, Türkçe bir mutfak envanteri uygulamasıdır.

> **Canlı demo:** Netlify üzerinde açılıyor. README'ye gerçek Netlify URL'si henüz eklenmedi.

**GitHub deposu:** [burakakgun1/akilli-dolap-envanteri-israf-onleyici](https://github.com/burakakgun1/akilli-dolap-envanteri-israf-onleyici)

## Ekran Görüntüsü

![TazeKal AI Ekran Görüntüsü](./screenshot.png)

*Dashboard ve malzeme envanteri görünümü.*

![TazeKal AI tarif önerileri ekran görüntüsü](./screenshot-recipes.png)

*Tarif eşleştirme çekmecesi ve pişirme adımları.*

## Temel Özellikler

- **Tazelik Radarı:** SKT'ye kalan takvim gününe göre ürünleri sınıflandırır: geçmiş tarih, bugün/yarın tüket, 2–3 gün içinde tüket ve taze.
- **Envanter yönetimi:** Malzeme ekleme, arama, kategori/tazelik filtresi, tüketildi olarak işaretleme ve silme.
- **Akıllı Tarif Eşleştirici:** Tarif havuzunu dolaptaki malzemelerle karşılaştırır; eşleşme yüzdesini ve eksik malzemeleri gösterir. SKT'sine 0–3 gün kalmış eşleşen ürünleri içeren tariflere ek sıralama puanı verir.
- **Pişirme otomasyonu:** “Bu Tarifi Pişirdim” seçilen tarifle eşleşen malzemeleri stoktan düşer ve kurtarılan ürün sayacını günceller. Birim dönüşümü mümkün olduğunda kalan miktar korunur.
- **İsraf Skoru:** Tüketilen ürünler için sayaç ve puan özeti sağlar.
- **LocalStorage:** Envanter ve sayaç tarayıcıda saklanır; uygulama sunucusuna gönderilmez. “Örnek dolap yükle” ile Türkçe demo verisi eklenebilir.
- **Responsive dashboard:** Mobil ve masaüstü için uyarlanan özet kartları, ürün kartları ve tarif çekmecesi.

### Tazelik durumları

| Durum | SKT'ye kalan süre | Uygulamadaki davranış |
| --- | ---: | --- |
| Tarihi geçmiş | 0 günden az | Envanterde uyarı gösterilir; tarif eşleştirmede kullanılabilir malzeme sayılmaz. |
| Kritik | 0–1 gün | Acil tüketim uyarısı ve tariflerde kurtarma önceliği. |
| Yaklaşıyor | 2–3 gün | Tarif sıralamasında ek öncelik. |
| Taze | 4 gün ve üzeri | Normal tazelik durumu. |

## Kullanılan Teknolojiler

| Teknoloji | Kullanım |
| --- | --- |
| React 18 | Fonksiyonel bileşenler, state ve custom hook'lar |
| Vite 6 | Geliştirme sunucusu ve üretim derlemesi |
| Tailwind CSS 3 | Responsive arayüz ve durum stilleri |
| Lucide React | Arayüz ikonları |
| Browser LocalStorage | Envanter ve kurtarılan ürün sayacının yerel saklanması |

## Kurulum ve Yerelde Çalıştırma

Gereksinimler: Node.js 18 veya üzeri ve npm.

```bash
git clone https://github.com/burakakgun1/akilli-dolap-envanteri-israf-onleyici.git
cd akilli-dolap-envanteri-israf-onleyici
npm install
npm run dev
```

Vite yerel geliştirme adresini terminalde gösterir (genellikle `http://localhost:5173`).

Üretim derlemesini yerelde almak için:

```bash
npm run build
npm run preview
```

## Proje Yapısı

```text
src/
├── components/       # Navbar, özet kartları, malzeme kartları ve modallar
├── data/             # Tarif havuzu ve demo envanter
├── hooks/            # LocalStorage ve envanter state yönetimi
└── utils/            # SKT hesaplama, LocalStorage ve recipe matcher
```

## Yapay Zekâ Kullanım Raporu

Bu projede yapay zekâ, Codex üzerinden planlama, kod üretimi, iyileştirme ve dokümantasyon yardımcısı olarak kullanıldı. Aşağıdaki istemler, çalışma sırasında verilen isteklerin temsilî özetleridir; birebir konuşma dökümü değildir.

| Aşama | Yapay zekânın katkısı | Kullanılan istemin özeti |
| --- | --- | --- |
| Planlama ve veri modeli | React/Vite projesi için klasör yapısı, malzeme/tarif şemaları, SKT yardımcıları ve LocalStorage katmanı oluşturuldu. | “TazeKal AI için modüler klasör yapısı kur; ingredients ve recipes modellerini, kalan gün hesaplamasını, LocalStorage katmanını, Türkçe demo malzemeleri ve tarif havuzunu hazırla.” |
| Tailwind UI bileşenleri | Responsive dashboard; navbar, Bento özetleri, ürün ekleme formu, filtreli malzeme kartları ve boş durumlar üretildi. | “React, Tailwind ve Lucide ile ürün ekleme, arama, durum/kategori filtreleme, tüketme ve silme aksiyonları olan mobil uyumlu mutfak dashboard’u oluştur.” |
| Tarif eşleştirme algoritması | Tarif malzemeleri envanterle karşılaştırıldı; uyum yüzdesi, eksikler ve 0–3 gün kalan ürünlere öncelik hesaplandı. | “recipes.js havuzunu dolaptaki malzemelerle karşılaştır; SKT’si yaklaşan ürünleri kurtaran tariflere ek puan ver ve eşleşmeleri sıralı döndür.” |
| Pişirme otomasyonu | Tarif çekmecesi ve pişirme sonrası eşleşen stokları düşürüp kurtarılan ürün sayacını güncelleyen akış eklendi. | “Tarif detaylarını ve mevcut/eksik malzemeleri göster; ‘Pişirdim’ aksiyonunda kullanılanları LocalStorage envanterinden düş ve sayacı artır.” |
| Son kontrol ve dokümantasyon | Boş dolap, geçmiş SKT, hatalı LocalStorage verisi ve dar ekran davranışları incelendi; README taslağı hazırlandı. | “Edge-case hatalarını gider; kurulum, özellikler, teknoloji yığını, demo/görsel alanı ve yapay zekâ kullanım raporu içeren profesyonel README hazırla.” |

Tarif eşleştirme şu anda harici bir üretken yapay zekâ servisi veya model API'si çağırmaz. `recipeMatcher.js`, yerel tarif havuzunu ve kullanıcının tarayıcıdaki envanterini deterministik eşleştirme ve öncelik kurallarıyla işler. Yapay zekâ desteği geliştirme sürecinde kod ve dokümantasyon üretimi için kullanılmıştır.

## Veri ve Gizlilik

Uygulamanın mevcut sürümü frontend tabanlıdır. Malzeme ve sayaç verileri kullanılan tarayıcının LocalStorage alanında tutulur. Tarayıcı verilerini temizlemek uygulama verilerini de siler. Farklı cihazlar arasında senkronizasyon veya sunucu yedeklemesi bulunmaz.

## Canlıya Alma

Vercel veya Netlify üzerinde yeni bir proje olarak GitHub deposunu bağlayın. Framework olarak Vite algılanmalıdır; build komutu `npm run build`, çıktı dizini `dist` değeridir. Dağıtım tamamlandıktan sonra en üstteki canlı demo alanına gerçek URL'yi ekleyin.

## Lisans

Bu depo için açık kaynak lisansı henüz tanımlanmamıştır. Public olarak yayımlamadan önce kullanım ve yeniden dağıtım koşullarını belirlemek için uygun bir `LICENSE` dosyası ekleyin.
