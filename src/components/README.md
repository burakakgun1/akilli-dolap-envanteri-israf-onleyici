# Bileşen yerleşimi

Önerilen yapı:

- `dashboard/`: Bento Grid özet kartları ve günlük öneriler
- `inventory/`: envanter listesi, malzeme formu ve SKT durum rozeti
- `recipes/`: tarif kartı, tarif detay görünümü ve filtreler
- `ui/`: uygulama genelinde kullanılan düğme, modal ve rozet gibi temel parçalar

Sunum bileşenlerini küçük ve iş odaklı tutun; envanter işlemlerini `useIngredients`
hook'u, SKT etiketlerini `utils/dateUtils.js` üzerinden besleyin.
