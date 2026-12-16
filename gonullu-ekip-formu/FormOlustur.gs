/**
 * Gençlik Merkezi – Uluslararası Gençlik Değişimleri & Erasmus+ Proje Ekibi
 * Başvuru Formu oluşturucu (Google Apps Script)
 *
 * KULLANIM:
 *  1. https://script.google.com adresine gidin → "Yeni proje".
 *  2. Bu dosyanın tamamını yapıştırın, kaydedin.
 *  3. Üstteki menüden "formOlustur" fonksiyonunu seçip "Çalıştır"a basın.
 *  4. İlk çalıştırmada Google izin ister → hesabınızı seçip izin verin.
 *  5. "Yürütme günlüğü"nde formun düzenleme linki, paylaşım linki ve
 *     yanıtların düştüğü Google E-Tablo linki yazılır.
 *
 * Aşağıdaki AYARLAR kısmını kendi merkezinize göre değiştirin.
 */

// ---------------- AYARLAR ----------------
var MERKEZ_ADI = 'XXX Gençlik Merkezi';
var ILETISIM_EPOSTA = 'gencmerkezi@ornek.com';
var SON_BASVURU_TARIHI = '31 Ocak 2027';
// -----------------------------------------

function formOlustur() {
  var form = FormApp.create(MERKEZ_ADI + ' | Uluslararası Projeler & Erasmus+ Ekip Başvuru Formu');

  form.setDescription(
    'Merhaba! 👋\n\n' +
    MERKEZ_ADI + ' olarak uluslararası gençlik değişimleri, Erasmus+ Gençlik projeleri ' +
    '(Gençlik Değişimleri, Gençlik Çalışanları Hareketliliği, Katılım Faaliyetleri, ' +
    'Ortaklıklar) ve Avrupa Dayanışma Programı faaliyetlerinde birlikte çalışacağımız ' +
    'ekip arkadaşlarını arıyoruz.\n\n' +
    'Ekibimizde; proje yazımı, ortak bulma, katılımcı seçimi, faaliyet yürütme, ' +
    'sosyal medya/tanıtım, çeviri, lojistik ve yaygınlaştırma gibi görevler yer alıyor.\n\n' +
    '🗓 Son başvuru: ' + SON_BASVURU_TARIHI + '\n' +
    '⏱ Formu doldurmak yaklaşık 8–10 dakika sürer.\n' +
    '📩 Sorularınız için: ' + ILETISIM_EPOSTA
  );

  // Google bazı ayarları zaman zaman değiştiriyor; hata verirse atlanır.
  guvenli(function () { form.setCollectEmail(true); });
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Başvurunuz bize ulaştı, teşekkür ederiz! 🎉\n' +
    'Başvurular son başvuru tarihinden sonra değerlendirilecek; ön elemeyi geçen adaylarla ' +
    'kısa bir tanışma görüşmesi için e-posta veya telefonla iletişime geçeceğiz.'
  );

  // ===== BÖLÜM 1: KİŞİSEL BİLGİLER =====
  form.addSectionHeaderItem().setTitle('1. Kişisel Bilgiler');

  form.addTextItem().setTitle('Ad Soyad').setRequired(true);

  form.addDateItem()
    .setTitle('Doğum Tarihi')
    .setHelpText('Erasmus+ Gençlik Değişimlerine 13–30 yaş arası gençler katılabilir; gençlik çalışanı faaliyetlerinde yaş sınırı yoktur.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Cinsiyet')
    .setChoiceValues(['Kadın', 'Erkek', 'Belirtmek istemiyorum'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Cep Telefonu')
    .setHelpText('Örn: 05XX XXX XX XX')
    .setValidation(FormApp.createTextValidation()
      .requireTextMatchesPattern('^[0-9 +()-]{10,20}$')
      .setHelpText('Lütfen geçerli bir telefon numarası girin.')
      .build())
    .setRequired(true);

  form.addTextItem().setTitle('Yaşadığınız İl / İlçe').setRequired(true);

  form.addTextItem()
    .setTitle('Instagram veya LinkedIn profiliniz (isteğe bağlı)');

  // ===== BÖLÜM 2: EĞİTİM & MESLEK =====
  form.addPageBreakItem().setTitle('2. Eğitim ve Mesleki Durum');

  form.addMultipleChoiceItem()
    .setTitle('Şu anki durumunuz')
    .setChoiceValues(['Lise öğrencisi', 'Ön lisans öğrencisi', 'Lisans öğrencisi',
      'Yüksek lisans / Doktora öğrencisi', 'Mezun – çalışıyor', 'Mezun – iş arıyor'])
    .showOtherOption(true)
    .setRequired(true);

  form.addTextItem()
    .setTitle('Okul / Bölüm veya Meslek')
    .setHelpText('Örn: Ankara Üniversitesi – Uluslararası İlişkiler / Öğretmen')
    .setRequired(true);

  // ===== BÖLÜM 3: DİL BECERİLERİ =====
  form.addPageBreakItem().setTitle('3. Dil Becerileri');

  form.addGridItem()
    .setTitle('Yabancı dil seviyeniz')
    .setRows(['İngilizce', 'Almanca', 'Fransızca', 'İspanyolca', 'İtalyanca', 'Arapça', 'Rusça'])
    .setColumns(['Bilmiyorum', 'Başlangıç (A1-A2)', 'Orta (B1-B2)', 'İleri (C1-C2)'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Yukarıda olmayan başka bir dil biliyorsanız yazınız (dil – seviye)');

  // ===== BÖLÜM 4: DENEYİM =====
  form.addPageBreakItem().setTitle('4. Deneyim');

  form.addCheckboxItem()
    .setTitle('Daha önce katıldığınız faaliyetler')
    .setChoiceValues([
      'Hiç katılmadım',
      'Erasmus+ Gençlik Değişimi (Youth Exchange)',
      'Gençlik Çalışanları Hareketliliği / Eğitim Kursu (Training Course)',
      'Erasmus+ Öğrenim / Staj Hareketliliği',
      'Avrupa Dayanışma Programı (ESC) gönüllülüğü',
      'Gençlik merkezi / STK gönüllülüğü',
      'Ulusal gençlik projeleri (Bakanlık, Ajans vb.)'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Daha önce bir proje YAZDINIZ mı ya da yazım sürecinde yer aldınız mı?')
    .setChoiceValues([
      'Hayır, hiç deneyimim yok',
      'Yazım sürecine destek verdim',
      'Proje yazdım ama kabul almadı',
      'Proje yazdım ve kabul aldı'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Deneyimlerinizi kısaca anlatır mısınız?')
    .setHelpText('Proje adı, yılı, ülkesi ve sizin rolünüz (katılımcı, grup lideri, kolaylaştırıcı vb.)');

  form.addMultipleChoiceItem()
    .setTitle('Geçerli bir pasaportunuz var mı?')
    .setChoiceValues(['Evet', 'Hayır, ama çıkartabilirim', 'Hayır'])
    .setRequired(true);

  // ===== BÖLÜM 5: İLGİ ALANLARI & ROLLER =====
  form.addPageBreakItem().setTitle('5. Ekipte Almak İstediğiniz Görevler');

  form.addCheckboxItem()
    .setTitle('Hangi görevlerde yer almak istersiniz?')
    .setHelpText('Birden fazla seçebilirsiniz.')
    .setChoiceValues([
      'Proje fikri geliştirme ve proje yazımı',
      'Uluslararası ortak bulma ve iletişim (yazışmalar, OID/PIC işlemleri)',
      'Faaliyet programı ve atölye tasarımı (yaygın eğitim yöntemleri)',
      'Grup liderliği / kolaylaştırıcılık',
      'Katılımcı duyurusu ve seçimi',
      'Sosyal medya, grafik tasarım, video çekim/kurgu',
      'Lojistik (ulaşım, konaklama, vize, sigorta)',
      'Bütçe ve raporlama',
      'Çeviri ve tercümanlık',
      'Yaygınlaştırma ve etki faaliyetleri'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('İlgilendiğiniz proje temaları')
    .setChoiceValues([
      'Çevre ve iklim değişikliği',
      'Dijital dönüşüm ve medya okuryazarlığı',
      'Kapsayıcılık ve çeşitlilik / dezavantajlı gençler',
      'Demokratik katılım ve aktif vatandaşlık',
      'Girişimcilik ve istihdam',
      'Sağlıklı yaşam, spor ve ruh sağlığı',
      'Kültür, sanat ve kültürel miras',
      'İnsan hakları ve barış eğitimi'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Sahip olduğunuz beceriler')
    .setChoiceValues([
      'Canva / Photoshop / grafik tasarım',
      'Video çekim ve kurgu',
      'Sunum ve topluluk önünde konuşma',
      'Excel / bütçe hazırlama',
      'Akademik / resmi yazışma',
      'Müzik, drama, dans vb. sanatsal beceriler',
      'Organizasyon ve etkinlik yönetimi'
    ])
    .showOtherOption(true);

  // ===== BÖLÜM 6: MOTİVASYON =====
  form.addPageBreakItem().setTitle('6. Motivasyon');

  form.addParagraphTextItem()
    .setTitle('Neden ekibimizde yer almak istiyorsunuz?')
    .setHelpText('En az 3–4 cümle ile anlatmanızı rica ederiz.')
    .setValidation(FormApp.createParagraphTextValidation()
      .requireTextLengthGreaterThanOrEqualTo(100)
      .setHelpText('Lütfen en az 100 karakter yazın.')
      .build())
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Hayata geçirmek istediğiniz bir proje fikriniz var mı? Kısaca anlatın.')
    .setHelpText('Tema, hedef kitle, olası ortak ülkeler, faaliyet fikirleri...');

  form.addScaleItem()
    .setTitle('Uluslararası ortamda farklı kültürlerden insanlarla çalışma konusunda kendinizi ne kadar rahat hissediyorsunuz?')
    .setBounds(1, 5)
    .setLabels('Hiç rahat değilim', 'Çok rahatım')
    .setRequired(true);

  // ===== BÖLÜM 7: ZAMAN & KATILIM =====
  form.addPageBreakItem().setTitle('7. Zaman ve Katılım');

  form.addMultipleChoiceItem()
    .setTitle('Ekip çalışmalarına haftada ne kadar zaman ayırabilirsiniz?')
    .setChoiceValues(['1–2 saat', '3–5 saat', '6–10 saat', '10 saatten fazla'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Hangi zamanlarda müsaitsiniz?')
    .setChoiceValues(['Hafta içi gündüz', 'Hafta içi akşam', 'Hafta sonu'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Toplantılara hangi şekilde katılabilirsiniz?')
    .setChoiceValues(['Yüz yüze (gençlik merkezinde)', 'Çevrim içi', 'Her ikisi de olur'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Yurt dışı faaliyetlerde grup lideri olarak görev alabilir misiniz?')
    .setChoiceValues(['Evet', 'Hayır', 'Emin değilim'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Bizi nereden duydunuz?')
    .setChoiceValues(['Instagram', 'Gençlik merkezi duyurusu', 'Arkadaş tavsiyesi', 'Okul / Üniversite', 'WhatsApp grubu'])
    .showOtherOption(true);

  // ===== BÖLÜM 8: ONAY =====
  form.addPageBreakItem().setTitle('8. Onay');

  form.addCheckboxItem()
    .setTitle('KVKK Aydınlatma ve Açık Rıza Onayı')
    .setHelpText(
      'Bu formda paylaştığım kişisel verilerimin, 6698 sayılı Kişisel Verilerin Korunması Kanunu ' +
      'kapsamında yalnızca ' + MERKEZ_ADI + ' tarafından ekip seçimi ve proje faaliyetleri ' +
      'ile ilgili iletişim amacıyla işlenmesine ve saklanmasına onay veriyorum.')
    .setChoiceValues(['Okudum, onaylıyorum.'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Fotoğraf / Video Onayı')
    .setHelpText('Faaliyetlerde çekilen fotoğraf ve videolarda yer almama ve bunların yaygınlaştırma amacıyla kullanılmasına izin veriyorum.')
    .setChoiceValues(['Onaylıyorum.'])
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('18 yaşından küçükseniz: Velinizin başvurunuzdan haberi var mı?')
    .setChoiceValues(['18 yaşından büyüğüm', 'Evet, velim onaylıyor', 'Hayır']);

  // ===== YANITLARI E-TABLOYA BAĞLA =====
  Logger.log('✅ Form oluşturuldu!');
  Logger.log('✏️ Düzenleme linki : ' + form.getEditUrl());

  // Yeni Google Forms sürümünde formlar "yayınlanmamış" oluşturulabiliyor.
  guvenli(function () { form.setPublished(true); });
  guvenli(function () { Logger.log('🔗 Paylaşım linki  : ' + form.getPublishedUrl()); });

  guvenli(function () {
    var ss = SpreadsheetApp.create(MERKEZ_ADI + ' – Ekip Başvuruları (Yanıtlar)');
    form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
    Logger.log('📊 Yanıt tablosu   : ' + ss.getUrl());
  });
}

function guvenli(fn) {
  try { fn(); } catch (e) { Logger.log('⚠️ Atlandı: ' + e.message); }
}
