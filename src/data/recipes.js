/** Hazır tarif havuzu; miktarlar 2-4 kişilik yaklaşık ölçülerdir. */
export const recipes = [
  {
    id: 'mercimek-corbasi', title: 'Kırmızı Mercimek Çorbası', prepTime: 35, difficulty: 'kolay', imageEmoji: '🍲',
    ingredients: [{ name: 'kırmızı mercimek', quantity: 1, unit: 'su bardağı' }, { name: 'soğan', quantity: 1, unit: 'adet' }, { name: 'havuç', quantity: 1, unit: 'adet' }, { name: 'tereyağı', quantity: 1, unit: 'yemek kaşığı' }],
    steps: ['Mercimeği yıkayıp süzün; soğan ve havucu doğrayın.', 'Sebzeleri yağda kısa süre kavurun, mercimek ve 6 su bardağı su ekleyin.', 'Mercimekler yumuşayınca blenderdan geçirin; tuz ve kimyonla tatlandırın.'],
  },
  {
    id: 'menemen', title: 'Menemen', prepTime: 20, difficulty: 'kolay', imageEmoji: '🍳',
    ingredients: [{ name: 'yumurta', quantity: 3, unit: 'adet' }, { name: 'domates', quantity: 2, unit: 'adet' }, { name: 'yeşil biber', quantity: 2, unit: 'adet' }, { name: 'zeytinyağı', quantity: 1, unit: 'yemek kaşığı' }],
    steps: ['Biberleri doğrayıp zeytinyağında yumuşatın.', 'Küp doğranmış domatesleri ekleyip suyunu çekene kadar pişirin.', 'Yumurtaları kırıp karıştırın; damak tadınıza göre tuz ekleyin.'],
  },
  {
    id: 'imam-bayildi', title: 'İmam Bayıldı', prepTime: 60, difficulty: 'orta', imageEmoji: '🍆',
    ingredients: [{ name: 'patlıcan', quantity: 4, unit: 'adet' }, { name: 'soğan', quantity: 2, unit: 'adet' }, { name: 'domates', quantity: 3, unit: 'adet' }, { name: 'sarımsak', quantity: 3, unit: 'diş' }],
    steps: ['Patlıcanları alacalı soyup tuzlu suda bekletin ve kurulayın.', 'Soğan, sarımsak ve domatesi zeytinyağında pişirerek iç harcı hazırlayın.', 'Patlıcanları ortadan açıp harçla doldurun; az su ekleyip kısık ateşte yumuşatın.'],
  },
  {
    id: 'menemenli-bulgur-pilavi', title: 'Domatesli Bulgur Pilavı', prepTime: 30, difficulty: 'kolay', imageEmoji: '🍅',
    ingredients: [{ name: 'pilavlık bulgur', quantity: 1, unit: 'su bardağı' }, { name: 'domates', quantity: 2, unit: 'adet' }, { name: 'yeşil biber', quantity: 1, unit: 'adet' }, { name: 'salça', quantity: 1, unit: 'yemek kaşığı' }],
    steps: ['Biberi yağda kavurun, salçayı ekleyin.', 'Rendelenmiş domatesleri ve bulguru ilave edip karıştırın.', '2 su bardağı sıcak su ve tuz ekleyin; suyunu çekene kadar pişirip dinlendirin.'],
  },
  {
    id: 'kabak-mucveri', title: 'Kabak Mücveri', prepTime: 35, difficulty: 'kolay', imageEmoji: '🥒',
    ingredients: [{ name: 'kabak', quantity: 3, unit: 'adet' }, { name: 'yumurta', quantity: 2, unit: 'adet' }, { name: 'un', quantity: 4, unit: 'yemek kaşığı' }, { name: 'dereotu', quantity: 0.5, unit: 'demet' }],
    steps: ['Kabakları rendeleyin ve fazla suyunu iyice sıkın.', 'Yumurta, un, dereotu, taze soğan ve peyniri karıştırıp baharatlayın.', 'Karışımdan kaşıkla alıp az yağda iki yüzünü kızartın.'],
  },
  {
    id: 'kuru-fasulye', title: 'Kuru Fasulye', prepTime: 70, difficulty: 'orta', imageEmoji: '🫘',
    ingredients: [{ name: 'kuru fasulye', quantity: 2, unit: 'su bardağı' }, { name: 'soğan', quantity: 1, unit: 'adet' }, { name: 'domates salçası', quantity: 1, unit: 'yemek kaşığı' }, { name: 'biber salçası', quantity: 1, unit: 'tatlı kaşığı' }],
    steps: ['Fasulyeleri bir gece önceden ıslatıp süzün ve hafif diri kalacak şekilde haşlayın.', 'Soğanı yağda kavurup salçaları ekleyin.', 'Fasulye ve üzerini geçecek kadar sıcak su ekleyin; kısık ateşte yumuşayana dek pişirin.'],
  },
  {
    id: 'tavuk-sote', title: 'Sebzeli Tavuk Sote', prepTime: 35, difficulty: 'kolay', imageEmoji: '🍗',
    ingredients: [{ name: 'tavuk göğsü', quantity: 400, unit: 'g' }, { name: 'kapya biber', quantity: 1, unit: 'adet' }, { name: 'yeşil biber', quantity: 2, unit: 'adet' }, { name: 'domates', quantity: 2, unit: 'adet' }],
    steps: ['Tavukları küp doğrayıp kızgın tavada suyunu salıp çekene kadar pişirin.', 'Doğranmış biberleri ekleyip birkaç dakika kavurun.', 'Domates ve baharatları ekleyin; tavuk tamamen pişene kadar kapağı kapalı tutun.'],
  },
  {
    id: 'kiymali-pide', title: 'Ev Usulü Kıymalı Pide', prepTime: 55, difficulty: 'orta', imageEmoji: '🥙',
    ingredients: [{ name: 'un', quantity: 3, unit: 'su bardağı' }, { name: 'kıyma', quantity: 250, unit: 'g' }, { name: 'soğan', quantity: 1, unit: 'adet' }, { name: 'domates', quantity: 1, unit: 'adet' }],
    steps: ['Un, ılık su, maya ve tuzla yumuşak bir hamur yoğurup mayalandırın.', 'Kıymayı ince soğan, domates ve biberle karıştırıp baharatlayın.', 'Hamuru oval açın, harcı yayın ve kenarlarını kapatın; yüksek ısıda kızarana kadar pişirin.'],
  },
  {
    id: 'yayla-corbasi', title: 'Yayla Çorbası', prepTime: 40, difficulty: 'orta', imageEmoji: '🥣',
    ingredients: [{ name: 'yoğurt', quantity: 1, unit: 'su bardağı' }, { name: 'pirinç', quantity: 0.5, unit: 'su bardağı' }, { name: 'yumurta sarısı', quantity: 1, unit: 'adet' }, { name: 'nane', quantity: 1, unit: 'tatlı kaşığı' }],
    steps: ['Pirinci 5 su bardağı suyla yumuşayana kadar haşlayın.', 'Yoğurt, yumurta sarısı ve unu pürüzsüz çırpın; çorbanın sıcak suyuyla ılıştırın.', 'Karışımı tencereye azar azar katıp karıştırın; kaynayınca naneli yağı gezdirin.'],
  },
  {
    id: 'zeytinyagli-taze-fasulye', title: 'Zeytinyağlı Taze Fasulye', prepTime: 50, difficulty: 'kolay', imageEmoji: '🫛',
    ingredients: [{ name: 'taze fasulye', quantity: 500, unit: 'g' }, { name: 'domates', quantity: 2, unit: 'adet' }, { name: 'soğan', quantity: 1, unit: 'adet' }, { name: 'zeytinyağı', quantity: 4, unit: 'yemek kaşığı' }],
    steps: ['Fasulyeleri ayıklayıp yıkayın; soğanı ince doğrayın.', 'Soğan ve fasulyeyi zeytinyağında birkaç dakika çevirin.', 'Rendelenmiş domates, tuz ve az sıcak su ekleyin; kısık ateşte yumuşatın.'],
  },
  {
    id: 'saksuka', title: 'Şakşuka', prepTime: 45, difficulty: 'orta', imageEmoji: '🍅',
    ingredients: [{ name: 'patlıcan', quantity: 2, unit: 'adet' }, { name: 'kabak', quantity: 1, unit: 'adet' }, { name: 'patates', quantity: 1, unit: 'adet' }, { name: 'domates', quantity: 3, unit: 'adet' }],
    steps: ['Patlıcan, kabak ve patatesi küp doğrayıp ayrı ayrı kızartın veya fırınlayın.', 'Sarımsak ve domatesi sos kıvamına gelene kadar pişirin.', 'Sebzeleri birleştirip domates sosunu üzerlerine dökün; ılık servis edin.'],
  },
  {
    id: 'firinda-somon', title: 'Fırında Baharatlı Somon', prepTime: 30, difficulty: 'kolay', imageEmoji: '🐟',
    ingredients: [{ name: 'somon fileto', quantity: 2, unit: 'adet' }, { name: 'limon', quantity: 1, unit: 'adet' }, { name: 'zeytinyağı', quantity: 2, unit: 'yemek kaşığı' }, { name: 'dereotu', quantity: 0.25, unit: 'demet' }],
    steps: ['Somonları yağlı kâğıt serili tepsiye alın; zeytinyağı, tuz ve karabiber sürün.', 'Limon dilimleri ve dereotunu ekleyin.', 'Önceden ısıtılmış 200°C fırında balık tamamen pişene kadar yaklaşık 15 dakika pişirin.'],
  },
  {
    id: 'sutlac', title: 'Fırın Sütlaç', prepTime: 55, difficulty: 'orta', imageEmoji: '🍮',
    ingredients: [{ name: 'süt', quantity: 1, unit: 'L' }, { name: 'pirinç', quantity: 0.5, unit: 'su bardağı' }, { name: 'şeker', quantity: 1, unit: 'su bardağı' }, { name: 'nişasta', quantity: 1, unit: 'yemek kaşığı' }],
    steps: ['Pirinci az suyla yumuşayana kadar haşlayın.', 'Sütü ve şekeri ekleyip karıştırarak kaynatın; nişastayı az sütle açıp tencereye katın.', 'Kaselere paylaştırıp üzerleri kızarana kadar fırının üst rafında pişirin.'],
  },
  {
    id: 'elma-kompostosu', title: 'Tarçınlı Elma Kompostosu', prepTime: 25, difficulty: 'kolay', imageEmoji: '🍎',
    ingredients: [{ name: 'elma', quantity: 3, unit: 'adet' }, { name: 'su', quantity: 1, unit: 'L' }, { name: 'şeker', quantity: 3, unit: 'yemek kaşığı' }, { name: 'tarçın çubuğu', quantity: 1, unit: 'adet' }],
    steps: ['Elmaları yıkayıp dilimleyin.', 'Su, şeker ve tarçını kaynatıp elmaları ekleyin.', 'Elmalar hafif yumuşayınca ocaktan alın ve soğuk servis edin.'],
  },
];

export default recipes;
