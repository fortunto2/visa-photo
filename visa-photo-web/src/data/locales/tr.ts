import type { Dict } from "../i18n";

/**
 * Turkish. The titles are built as noun compounds — "Kanada vize fotoğrafı" — because that is
 * the one construction whose suffix does not change with the word in front of it: the
 * possessive lands on fotoğraf, and fotoğrafı stays fotoğrafı whatever precedes it. Anything
 * with a case suffix on the country would need vowel harmony that no shared template can do
 * (Kanada'ya but İngiltere'ye, ABD'ye but Hindistan'a).
 */
const tr: Dict = {
  nav: { countries: "Tüm ülkeler", models: "Arka plan modelleri", tools: "Araçlar" },
  unit: { mm: "mm", cm: "cm", in: "inç", px: "px", kb: "KB", mb: "MB" },
  dateLocale: "tr-TR",
  readHere: "Bu sayfayı Türkçe okuyun",

  kindName: { visa: "Vize", passport: "Pasaport", permit: "İkamet izni" },
  gen: {
    docTitle: ({ country, doc }) => `${country} ${doc.toLocaleLowerCase("tr")} fotoğrafı`,
    pageTitle: ({ country, doc, size }) =>
      `${country} ${doc.toLocaleLowerCase("tr")} fotoğraf ölçüsü ${size} — online biyometrik fotoğraf yapma (ücretsiz)`,
    docNotes: ({ background, size, headMm, mm }) =>
      `${background} arka plan, ${size}, çeneden tepeye baş yüksekliği yaklaşık ${headMm} ${mm}.`,
  },

  answer: ({ w, h, kb, format, bg }) =>
    `${bg} arka plan üzerinde, ${format} biçiminde ve en çok ${kb} KB olan ${w} × ${h} piksellik bir fotoğraf gerekiyor. ` +
    `Hemen burada hazırlayın. Fotoğrafınız tarayıcınızda işlenir, hiçbir yere yüklenmez.`,
  verified: ({ date, source }) => `${date} tarihinde doğrulandı · ${source}`,
  checkerVerified: ({ date }) =>
    `Bu sayfadan çıkan bir fotoğraf, ${date} tarihinde kurumun resmî fotoğraf denetiminden geçti`,
  backgroundIn: { white: "beyaz", "light-grey": "açık gri" },
  backgroundName: { white: "Beyaz", "light-grey": "Açık gri" },

  spec: {
    heading: "Teknik şartname",
    print: "Baskı ölçüsü",
    digital: "Dijital ölçü",
    background: "Arka plan",
    headHeight: "Baş yüksekliği",
    eyeLine: "Göz hizası",
    file: "Dosya",
    perSheet: "Sayfa başına",
    fromBottom: "alttan",
    pieces: "fotoğraf",
  },

  tool: {
    dropTitle: "Fotoğrafınızı buraya bırakın",
    dropSub: (doc) =>
      `Fotoğrafınız ${doc} şartnamesine göre kırpılır, yüz hizalanır, arka plan temizlenir — hepsi tek adımda`,
    choose: "Dosya seçin",
    camera: "ya da kameranızı kullanın",
    working: "İşleniyor…",
    framedTo: (size) => `${size} ölçüsüne çerçevelendi`,
    downloadJpeg: "JPEG indirin",
    downloadPng: "PNG, sıkıştırmasız",
    downloadSheet: (n) => `A4 sayfası · ${n} fotoğraf`,
    guideCrown: "tepe",
    guideEyes: (pct) => `gözler %${pct}`,
    guideChin: "çene",
    reset: "Baştan başlayın",
    checkResult: "Bu sonucu denetleyin",
    tip: "Taşımak için sürükleyin · yakınlaştırmak için kaydırın",

    removeBg: "Arka planı beyaz yapın",
    removeBgHint: "{mb} MB'lık model bir kez indirilir, sonrasında internetsiz çalışır",
    bgDone: "Arka plan değiştirildi",
    bgUndo: "Aslını geri getirin",
    tryBetterHint: "Daha ağır bir model deneyin. Saç ve gözlük, hafif modelin pes ettiği yerdir.",
    modelCaveat:
      "Tek bir model her fotoğrafın altından kalkmaz. Kenarlar tırtıklı çıktıysa daha büyük bir " +
      "model bunu genelde düzeltir — arkanızdaki düz bir duvar ise her modelden iyi sonuç verir.",
    cached: "Zaten indirildi",

    alignFace: "Yüze göre hizalayın",
    aligning: "Yüz aranıyor…",
    alignHint: "Başı ve göz hizasını bu belgenin istediği yere yerleştirir. 15 MB'lık model bir kez indirilir.",
    alignFailed: "Yüz bulunamadı — kırpmayı elle ayarlayın",
    tooTight: "Çok yakından çekilmiş: başınızın çevresinde bu belgeye göre kırpmaya yetecek boşluk yok. Biraz geri çekilip yeniden çekin.",
    aligned: "Yüze göre hizalandı",
    rotateLeft: "Sola çevirin",
    rotateRight: "Sağa çevirin",
    autoLevels: "Otomatik seviyeler",
    zoom: "Yakınlaştırma",

    undoLevels: "Ayarları geri alın",
    changeModel: "Modeli değiştirin",
    changeModelWhen: "Arka plan hâlâ beyaz olmadı mı, kenarlar tırtıklı mı?",
    modelsPageLink: "Modeller arasındaki fark",
    modelDefault: "Varsayılan",

    advanced: "Daha fazla ayar",
    advancedHint: "Çoğu fotoğrafta bunlara gerek kalmaz.",
    maxKb: "Dosya boyutu",
    maxKbHint: "Kurum {kb} KB yayımlıyor. Yalnızca portalınız kendi sınırını belirtiyorsa değiştirin.",
    brightness: "Parlaklık",
    contrast: "Kontrast",
    shadows: "Gölgeler",
    resetLevels: "Sıfırlayın",
    transparentBg: "Saydam arka plan (PNG)",
    transparentHint: "Arka planı kendisi ekleyen formlar için. Başvuruların çoğu beyaz ister.",
    faceOval: "Yüz ovalini gösterin",
    fileName: "Dosya adı",
    fileNamePlaceholder: "örneğin soyadınız",
    backdropLabel: "Arka plan rengi",
    backdropNames: {
      white: "Beyaz",
      "off-white": "Kırık beyaz",
      "light-grey": "Açık gri",
      "mid-grey": "Orta gri",
      "pale-blue": "Soluk mavi",
    },
    backdropRequired:
      "Bu belge {colour} istiyor. Diğer renkler ise bazı kurallar yalnızca “düz, açık renk” dediği " +
      "için burada; gri de açık renk saçın beyaz arka planda kaybolmasını önlüyor.",
  },

  trust: {
    inBrowser: "Tarayıcınızda işlenir",
    noServer: "Hiçbir sunucuya gitmez",
    noWatermark: "Filigran yok",
    noSignup: "Kayıt yok",
    free: "Ücretsiz, sınırsız",
    why: "Hiçbir şey yüklenmiyor, çünkü gerek yok. Kırpma tarayıcınızdaki bir tuval üzerinde yapılıyor, arka planı ise cihazınıza inip orada çalışan bir sinir ağı kaldırıyor. Yolculuk edenin tek şey modelin kendisi; fotoğrafınız sekmeden çıkmıyor. Kaynak kod açık olduğu için buna inanmak yerine bakıp doğrulayabilirsiniz.",
  },

  consent: {
    text: "Fotoğrafınız cihazınızda kalır, bu değişmez. Buradaki konu yalnızca ziyaretleri sayan Google analitiği. Siz izin verene kadar kapalı.",
    more: "Ayrıntılar",
    accept: "Analitiğe izin ver",
    decline: "Gerek yok",
  },

  guides: {
    title: "Rehberler",
    h1: "Fotoğraf kuruma nasıl ulaşıyor",
    lead: "Bunlar vize kuralları değil. Konu şu: sizden bir dosya isteniyor mu isten miyor mu — nerede yerinde fotoğraf çekiliyor, nerede evde hazırladığınız kabul edilmiyor, ve aynı adı taşıyan iki yol nerede farklı şeyler istiyor.",
    scope: "Bilerek dar tutuldu: burada hak, gerekçe, harç veya süre hakkında tavsiye yok. Onlar sürekli değişiyor ve burada onları denetleyen hiçbir şey yok. Her sayfa yalnızca kurumun fotoğrafla ne yaptığını, kaynağı ve okunduğu tarihi söyler.",
    forDocs: "İlgili belgeler",
  },

  seo: {
    requirements: "Fotoğraf şartları",
    requirementsIntro: (doc) => `Kabul edilen bir ${doc.toLocaleLowerCase("tr")} fotoğrafının karşılaması gereken her şey.`,
    howToShoot: "Evde nasıl çekilir",
    howToShootBody:
      "Düz bir duvardan yaklaşık iki metre uzakta, ışık yüzünüze eşit düşecek şekilde pencereye " +
      "dönük durun. Fotoğrafı çeken kişi makineyi aşağıdan değil göz hizasında tutsun. Nötr ifade, " +
      "ağız kapalı, iki kulak ve çene hattı görünür, başınızın arkasında gölge yok.",
    printing: "Baskı: sayfa başına kaç fotoğraf",
    printingBody: ({ n, w, h, dpi }) =>
      `${w} × ${h} mm ölçüsündeki ${n} fotoğraf, ${dpi} dpi ile tek bir A4 sayfasına sığar. ` +
      `%100 ölçekte yazdırın. “Sayfaya sığdır” seçeneği ölçüyü sessizce değiştirir, fotoğraf da şartnameye uymaz hâle gelir.`,
    faq: "Sık sorulanlar",
    sources: "Kaynaklar",
    disclaimer:
      "Burası bağımsız bir site, resmî bir kurum değil. Şartlar değişir; bu yüzden başvurudan önce " +
      "şartları resmî kaynaktan doğrulayın. Söz verdiğimiz şey, yayımlanmış şartnameye uyan bir " +
      "fotoğraftır. Başvurunun kabul edileceğine dair asla söz vermiyoruz.",
    disclaimerShort: "Bağımsız site, resmî kurum değil. Şartları resmî kaynaktan doğrulayın.",
    related: "İlgili sayfalar",
  },

  warn: {
    noEditing:
      "Bu kurum düzenleme yazılımı, filtre veya yapay zekâ araçlarıyla değiştirilmiş fotoğrafları " +
      "kabul etmiyor. Buradaki araçla çerçevelemeyi kontrol edin, başvuruda düzenlenmemiş bir " +
      "fotoğraf teslim edin.",
    noEditingAtAction:
      "Arka planı kaldırmak da fotoğrafı düzenlemek sayılır ve bu kurum düzenlenmiş fotoğrafları reddeder. " +
      "Bu aracı, çerçevelemenin işe yarayıp yaramadığını görmek için kullanın; teslim edeceğiniz dosya için değil.",
    noHomePrint: "Evde basılan fotoğraflar kabul edilmiyor — profesyonel baskı hizmeti kullanın.",
    studioOnly:
      "Bu kurum fotoğrafın ticari bir stüdyoda çekilmesini istiyor; stüdyo arkasına adını ve tarihi yazar. Buradaki araçla çerçevelemeyi ve ölçüleri görebilirsiniz, ama fotoğrafın kendisi stüdyodan gelmeli.",
    proceedAnyway: "Yine de kaldırın",
  },

  submission: {
    upload: "Dosya olarak gönderilir",
    print: "Basılı olarak teslim edilir",
    captured: "Randevuda sizin için çekilir",
  },

  countryPage: {
    faqDocs: (country) => `${country} hangi belgeler için fotoğraf istiyor?`,
    faqDocsA: ({ country, list }) =>
      `${country}: ${list}. Her sayfada tam ölçü ve o ölçüye kırpan bir araç var.`,
    faqSame: (country) => `${country} için bütün belgelerde tek bir fotoğraf işe yarar mı?`,
    faqSameYes: ({ size }) => `Evet — hepsi ${size} kullanıyor, tek bir dışa aktarma hepsine yeter.`,
    faqSameNo: "Hayır — ölçüler farklı, her biri için ayrı bir dışa aktarma gerekiyor.",
    h1: (country) => `${country}: fotoğraf şartları`,
    lead: ({ country, n }) =>
      `${country} için ${n} belge; her biri tam ölçüsü ve o ölçüye kırpan aracıyla birlikte.`,
    title: (country) => `${country} fotoğraf ölçüleri ve şartları — ücretsiz araç`,
    docHeadline: ({ title, size }) => `${title}: ${size}`,
  },

  agent: {
    heading: "Bunu bir yapay zekâ asistanına verin",
    lead:
      "Metni herhangi bir yapay zekâ asistanına yapıştırın; gereken her şey elinde olur: kesin " +
      "sayılar, geldikleri sayfa ve doğrulandıkları kaynak. Tam şartname ise aynı bilginin daha " +
      "uzun, ayrıntılı sürümüdür.",
    copyPrompt: "Asistanınız için metni kopyalayın",
    copySpec: "Tam şartnameyi kopyalayın",
    copied: "Kopyalandı",
    openSkills: "Asistan becerileri",
    disclaimer:
      "Göçmenlik danışmanlığı değil, bilgilendirme amaçlı kaynaktır. Başvuruyu başvuran doldurur ve imzalar.",
  },

  check: {
    tab: "Fotoğraf denetleme",
    seoTitle: (doc: string) => `${doc} denetleyici — ücretsiz, tarayıcınızda`,
    hubTitle: "Pasaport ve vize fotoğrafı denetleyici — ücretsiz, yükleme yok",
    h1: (doc: string) => `${doc}: denetleme`,
    seoDescription: (doc: string) => `Fotoğrafı buraya bırakın ve hangi şartları karşıladığını görün: ölçü, boyut, biçim, arka plan, baş yüksekliği ve göz hizası. Hiçbir şey yüklenmiyor, denetimler tarayıcınızda çalışıyor.`,
    makeTab: "Fotoğraf hazırlama",
    title: "Elinizdeki fotoğrafı denetleyin",
    lead:
      "Elinizde hazır bir dosya mı var? Buraya bırakın, hangi şartları karşıladığını görün. Hiçbir şey " +
      "yüklenmiyor — denetimler tarayıcınızda çalışıyor.",
    drop: "Denetlemek istediğiniz fotoğrafı buraya bırakın",
    choose: "Dosya seçin",
    allPass: "Ölçülebilen her şey uyuyor",
    someFail: "{n} denetim başarısız oldu",
    someWarn: "Her şey uyuyor, bakılması gereken bir nokta var",
    measured: "Ölçülen",
    expected: "İstenen",
    notChecked: "Bu denetimin söyleyemedikleri",
    notCheckedBody:
      "Yüz ifadesi, gözlerin açık olup olmadığı, gözlük, şapka veya " +
      "başörtüsü, başın arkasındaki gölge ve fotoğrafın ne kadar yeni olduğu. Buradan geçmesi, " +
      "dosyanın yeterince düz bir arka plan üzerinde doğru biçimde ve doğru boyutta olduğu " +
      "anlamına gelir; başvurunuzun kabul edileceği anlamına gelmez.",
    fixIt: "Burada düzeltin",
    checkFace: "Yüzü de denetleyin",
    checkingFace: "Yüz ölçülüyor…",
    faceHint: "Baş yüksekliği, göz hizası ve eğiklik. 15 MB'lık model bir kez indirilir.",
    noFace: "Bu fotoğrafta yüz bulunamadı",
    bgReplaced: "yazılımla değiştirildi",
    bgPhotographed: "kamerayla çekildi",
    legendGot: "yüzünüz nerede",
    legendWant: "bu belge nerede istiyor",
    labels: {
      dimensions: "Piksel ölçüsü",
      ratio: "En-boy oranı",
      filesize: "Dosya boyutu",
      format: "Biçim",
      "bg-brightness": "Arka plan parlaklığı",
      "bg-even": "Arka plan düzgünlüğü",
      "bg-synthetic": "Arka planın kaynağı",
      "head-height": "Baş yüksekliği",
      "eye-line": "Alttan göz hizası",
      tilt: "Baş eğikliği",
    },
  },

  hub: {
    h1: "Vize ve belge fotoğrafları, her ülkenin şartnamesine göre",
    lead:
      "Belgeyi seçin. Ölçüler kendiliğinden dolar, kırpma ve arka plan tek adımda biter, hiçbir şey " +
      "tarayıcınızdan dışarı çıkmaz.",
    stats: ({ docs, langs }) => `${docs} belge · ${langs} dil · ücretsiz, filigransız`,
    faq: [
      {
        q: "Gerçekten ücretsiz mi?",
        a:
          "Evet. Filigran da yok, kayıt da. Başka siteler ücretsiz önizleme gösterip temiz dosyayı " +
          "indirmek için para ister; burada indirmenin kendisi ücretsiz olan kısım.",
      },
      {
        q: "Fotoğrafım bir yere yükleniyor mu?",
        a:
          "Hayır. Kırpma ve arka plan kaldırma, tarayıcınızın içinde WebAssembly ile çalışır. " +
          "İndirilen tek şey arka plan modelidir, fotoğraf cihazdan hiç çıkmaz. Kaynak kod açık, " +
          "yani buna inanmak yerine bakıp doğrulayabilirsiniz.",
      },
      {
        q: "Fotoğrafta konumum ve telefon modelim kalıyor mu?",
        a:
          "Hayır. Telefon fotoğrafı EXIF verisi taşır — çekildiği yerin GPS koordinatları, kamera " +
          "modeli, tarih, bazen sahibinin adı — ve aslını gönderdiğinizde konsolosluk bunların " +
          "hepsini alır. Bu aracın ürettiği dosya sıfırdan kodlanır, dolayısıyla hiçbiri kalmaz: " +
          "yalnızca piksel verisi, bir renk profili ve baskı çözünürlüğü.",
      },
      {
        q: "Evde basabilir miyim?",
        a:
          "Evet. Her belge sayfası, doğru sayıda kopyayı doğru ölçüde içeren bir A4 sayfasını PNG ve " +
          "PDF olarak verir. %100 ölçekte yazdırın — “sayfaya sığdır” ölçüyü sessizce değiştirir. İyi bir ev yazıcısı ve fotoğraf kâğıdı " +
          "belgelerin çoğu için yeterli; stüdyo şart olan belgelerde bu, o belgenin sayfasında yazar.",
      },
      {
        q: "Başvurum kabul edilecek mi?",
        a:
          "Bunun sözünü veremeyiz, dürüst hiç kimse de veremez. Aracın güvence verdiği şey, seçtiğiniz " +
          "belgenin yayımlanmış şartnamesine uyan bir dosyadır. Şartlar değişir, bu yüzden başvurudan " +
          "önce her sayfada bağlantısı verilen resmî kaynağa bakın.",
      },
    ],
  },

  customPage: {
    title: "Biyometrik fotoğraf ölçüsü — 35x45, 3.5x4.5 cm veya piksel, ücretsiz",
    h1: "Her ölçüde fotoğraf: 35x45 mm, 3.5x4.5 cm, piksel",
    lead: "Yukarıdaki sayfaların kapsamadığı bir ölçü için: formunuzdaki sayıyı yazın, ona göre kırpalım. Milimetre, santimetre, inç ya da piksel — form hangisini istiyorsa. Her şey tarayıcınızda çalışır.",
    width: "Genişlik",
    height: "Yükseklik",
    unitMm: "mm",
    unitPx: "piksel",
    unitLabel: "Birim",
    fileSize: "En fazla dosya boyutu",
    dpi: "Çözünürlük",
    presetHint: "Sizin ölçünüz",
    common: "En çok sorulan ölçüler:",
    whenToUse: "Bu sayfa ne zaman gerekir",
    whenToUseBody: "Alışılmadık bir ölçü isteyen konsolosluk, kurum kartı, bilet ya da kendi milimetresini yazan bir form. Belgeniz listede varsa onun sayfasını kullanın: orada resmî kaynak, baş yüksekliği kuralı ve dosya boyutu sınırı da var — bunları çıplak bir ölçü söyleyemez.",
  },

  bgPage: {
    title: "Fotoğrafın arka planını kaldır — ücretsiz, hiçbir şey yüklenmez",
    cut: "Arka planı kaldır",
    h1: "Arka planı kaldırın veya değiştirin",
    lead: "Fotoğrafı bırakın, arka planı kesin, arkasına istediğiniz rengi koyun ya da saydam bırakın. Sinir ağı bu sekmenin içinde çalışır, fotoğraf cihazınızdan çıkmaz. Hesap yok, filigran yok, sınır yok.",
    colour: "Arkasına ne konsun:",
    keepTransparent: "Saydam kalsın",
    pickColour: "Herhangi bir renk",
    download: "İndir",
    whenToUse: "Bu sayfa ne işe yarar",
    whenToUseBody: "Belge fotoğrafı yalnızca bir kullanım; onun için ülke sayfaları var ve orada kırpma ile baş yüksekliği kuralı da birlikte geliyor. Bu sayfa geri kalan her şey için: profil fotoğrafı, ilan görseli, baskı, arka planı yakışmayan bir portre. Burada hiçbir şey ölçülmez, hiçbir şartnameyle karşılaştırılmaz — fotoğraf hangi boyutta girdiyse o boyutta çıkar.",
  },

  privacyPage: {
    title: "Gizlilik — bu site neyi topluyor, neyi toplamıyor",
    h1: "Gizlilik",
    lead: "Kısa, çünkü anlatacak pek bir şey yok. Fotoğrafınız hiçbir zaman yüklenmiyor ve danışman talep edip iletişim bilginizi yazmadığınız sürece burada hiçbir şey sizi tanımlamıyor. Aşağıdaki metin bunun tamamı ve kaynak koddan doğrulanabilsin diye yazıldı.",
    photoH: "Fotoğrafınız",
    photoP: "Cihazınızdan çıkmaz. Kırpma, düzleştirme ve baskı sayfası sekmenin içindeki bir canvas üzerinde çizilir, arka planı da makinenizde çalışan bir sinir ağı kaldırır. Yükleme yok; dolayısıyla sunucularımızda yüzünüzün bir kopyası da yok — sonradan silinmiyor, hiç ulaşmıyor. Denetleyici de aynı şekilde çalışır: dosyayı sekmede ölçer ve bulduğunu söyler.",
    modelsH: "Modeller",
    modelsP: "Arka planı kaldırmak ve yüzü bulmak için bir model gerekir; o model ilk istediğinizde bir içerik dağıtım ağından indirilir. Bu istek, her indirmede olduğu gibi, ağa IP adresinizi ve hangi dosyayı istediğinizi bildirir. Sonrasında model tarayıcınızın önbelleğinde kalır ve ikinci seferde ağ olmadan da çalışır. Fotoğrafınıza dair hiçbir şey onunla birlikte gitmez.",
    countingH: "Ziyaretlerin sayılması",
    countingP: "Sitenin kendi sayacı, kendi sunucusunda çalışır. Çerez koymaz, tarayıcınıza bir şey yazmaz ve kimlik oluşturmaz; bu yüzden sizi ziyaretler ya da siteler arasında izleyemez. Her olayda sayfa yolu, geldiyseniz yönlendiren site, saat, adresteki kampanya etiketleri ve hangi denetimleri kullandığınız yazılır — yüklediğiniz şey asla. Her web sunucusu gibi bizimki de isteğin geldiği IP adresini görür. Bir sayfa tarayıcınızda bozulursa ya da sunucumuz yanıt veremezse, sayaç hatayı da kaydeder: programın kendi hata mesajını, kodun neresinde olduğunu, sayfayı ve sitenin sürümünü. Adres parametreleri ve e-posta adresleri gönderilmeden önce tarayıcınızda, ardından erişim anahtarına benzeyen her şeyle birlikte sunucumuzda bir kez daha silinir; yazdıklarınızı, yüklediklerinizi veya kaydettiklerinizi asla okumayız. Hata metni en fazla 30 gün, sayısı ise her ziyaret gibi en fazla 90 gün saklanır.",
    googleH: "Google'ın ölçümü",
    googleP: "Sitede bir Google Tag Manager kapsayıcısı var ve kapalı başlıyor. Consent Mode varsayılanları o yüklenmeden önce tanımlanıyor; siz izin verene kadar hiçbir şey yazmıyor, hiçbir şey okumuyor. Reklam depolaması varsayılan olarak reddedilmiş durumda ve bu sitede onu açacak bir şey yok. Analitiğe izin verirseniz Google her yerde aldığı şeyleri alır: sayfa, yönlendiren, yaklaşık konum, cihaz.",
    storedH: "Tarayıcınızda kalanlar",
    storedP: "Üç şey, hepsi yerel: izin sorusuna verdiğiniz yanıt, tercih ettiğiniz arka plan modeli ve modellerin dosyaları. Tarayıcınızda bu sitenin verilerini temizlemek üçünü de siler; site sonrasında eskisi gibi çalışır, sadece yeniden sorar ve yeniden indirir.",
    leadH: "Danışman isterseniz",
    leadP: "Sohbet, gönder düğmesine basana kadar hiçbir şey göndermez. Yazdıklarınızı (sohbet mesajları, bıraktıysanız iletişim bilginiz dahil), bulunduğunuz sayfayı ve bağlantınızın geldiği ülkeyi gönderir. Talep bir Cloudflare D1 veritabanında saklanır ve bize e-postayla gelir. Talebi bir yapay zekâ asistanının da yardımıyla inceler ve size yanıt veririz; danışmana ihtiyacınız varsa talebi o ülkeyle ilgilenen bir danışmana iletiriz, danışman sizinle iletişime geçer. Danışmanlar bu yönlendirmeler için bize ücret ödeyebilir. Sohbetteki yanıtları Anthropic'in Claude modeli yazar; mesajlar bu amaçla ona iletilir. IP adresiniz yalnızca gönderim sıklığını sınırlamak için kullanılır ve saklanmaz. Talepleri bir yıl tutar, sonra sileriz. Sizinkinin daha önce silinmesi için info@superduperai.co adresine yazın. İletişim bilgisi bir e-posta adresiyse, bir kopyası e-posta aracımız Mailroom'da tutulur ve talep ile birlikte silinir.",
    notifyH: "DV-2027 açılınca e-posta",
    notifyP: "DV piyango sayfalarında, Dışişleri Bakanlığı DV-2027 başvuru tarihlerini açıkladığında tek bir mesaj almak için e-posta adresinizi bırakabilirsiniz. Adresi, sayfayı ve dilini bir Cloudflare D1 veritabanında saklarız ve yalnızca bu mesaj için kullanırız; danışmanlara ya da başka birine verilmez. Mesaj bir e-posta gönderim hizmetiyle gidecek ve adresi anında silen bir bağlantı içerecek. Gönderildikten sonra adres 30 gün içinde, her durumda da bir yıl sonra silinir. Daha önce silinmesini isterseniz info@superduperai.co adresine yazın. Bir kopyası, mesajı Amazon SES üzerinden gönderen e-posta aracımız Mailroom'da tutulur; buradaki adresle birlikte silinir.",
    hostingH: "Barındırma",
    hostingP: "Sayfalar, Cloudflare Pages tarafından sunulan statik dosyalardır. Cloudflare, her barındırıcının tuttuğu istek kayıtlarını tutar — IP adresleri dahil — siteyi sunmak ve kötüye kullanıma karşı korumak için. Bunları başka hiçbir amaçla okumuyoruz.",
    rightsH: "Hesap, ödeme, haklar",
    rightsP: "Hesap yok, kayıt yok ve ödenecek bir şey yok. Bir kişiye bağlı tek kayıt, gönderdiyseniz danışman talebidir: info@superduperai.co adresine yazın, neyi sakladığımızı söyleyelim, düzeltelim ya da silelim. Google analitiğine izin verdiyseniz ve bunu geri almak isterseniz aşağıdaki düğmeyi kullanın: anında geçerli olur ve etiket hiçbir şey saklamayı bırakır. Diğer her şey için bize yazın.",
    changeAnswer: "Analitik yanıtımı değiştir",
    answerCleared: "Sıfırlandı. Bir sonraki sayfada tekrar sorulacak.",
    contactH: "İletişim",
    contactP: "info@superduperai.co adresine yazın. Kaynak kod açık, dolayısıyla bu sayfadaki her iddia inanılmak yerine doğrulanabilir.",
  },

  kbPage: {
    title: "Fotoğrafı 50, 100 veya 200 KB'a düşür — ücretsiz, hiçbir şey yüklenmez",
    alsoCropQ: "Kırpmanız da gerekiyor mu?",
    alsoCropA: "Ölçüyü ve boyutu birlikte belirleyin",
    h1: "Fotoğrafı istenen KB'a düşürün",
    lead: "Bir formun dosyayı boyut sınırını aştığı için kabul etmemesi, fotoğrafın geri çevrilmesinin en yaygın nedeni. İstenen sayıyı seçin, fotoğraf tarayıcının içinde onun altına insin. Hiçbir şey yüklenmez ve siz istemedikçe ölçüler aynı kalır.",
    target: "Şunun altına indir:",
    run: "Küçült",
    working: "Küçültülüyor…",
    was: "Önce",
    now: "şimdi",
    missed: "Bu kadar küçültmek fotoğrafı bozmadan olmadı. Daha büyük bir sayı deneyin ya da en uzun kenarı da sınırlayın — ağırlığı asıl o düşürür.",
    keepSize: "En uzun kenar, form onu da sınırlıyorsa:",
    download: "İndir",
    whenToUse: "Bu ne zaman gerekir",
    whenToUseBody: "Portallar sınırı milimetreden çok daha sık kilobayt olarak yazar ve yüklemeyi hangi sınırın aşıldığını söylemeden geri çevirir. Belgeniz listedeyse onun sayfasını kullanın: oradaki dışa aktarma hem o kurumun sınırına göre sıkıştırır hem de aynı anda onun ölçüsüne kırpar.",
  },

  pdfPage: {
    title: "PDF'i 1, 2 veya 5 MB'a düşür — ücretsiz ve dosya cihazınızdan çıkmaz",
    h1: "PDF'i istenen MB'a düşürün",
    lead: "Formunuzun belirttiği sınırı seçin, belge tarayıcının içinde onun altına insin. Hiçbir şey yüklenmez — pasaport taraması, hesap dökümü ya da sözleşme söz konusuysa bu bir fotoğraftan çok daha önemli.",
    target: "Şunun altına sığdır:",
    run: "Küçült",
    working: "Çalışıyor…",
    was: "Önce",
    now: "şimdi",
    pages: "sayfa",
    missed: "Bu kadar küçültüp okunur bırakmak olmadı. Daha büyük bir sınır deneyin ya da belgeyi bölüp parçalar hâlinde gönderin.",
    rasterWarning: "Önce yumuşak yol denenir: yalnızca içindeki görseller yeniden kodlanır ve düzenleyicilerin bıraktığı meta veri çöpü atılır. Metin, yazı tipleri, bağlantılar ve OCR katmanı olduğu gibi kalır. Ancak bu sizin sınırınıza yetmezse her sayfa görüntü olarak yeniden çizilir — o hep daha küçüktür ve bedeli hep metindir.",
    keptText: "Metne dokunmadan yapıldı — hâlâ seçilebilir ve aranabilir.",
    becameImages: "Yalnız görseller yetmedi, sayfalar yeniden çizildi. Okunur, ama metin artık görüntünün parçası.",
    download: "İndir",
    fileLabel: "Dosya",
    whenToUse: "Bu ne zaman gerekir",
    whenToUseBody: "Vize portalları, üniversiteler ve bankalar sınırı megabayt olarak yazar, sonra hangi dosyanın aştığını söylemeden yüklemeyi geri çevirir. Olağan şüpheli, tam kamera çözünürlüğünde çekilmiş bir tarama. Burada her şey tarayıcınızda çalışır, belge bize hiç ulaşmaz — ve mesele tam da bu: sıkıştırılanlar genellikle pasaportlar, dökümler ve sözleşmelerdir, diğer bütün araçlar ise tam onları yüklemenizi ister.",
  },

  scansPage: {
    title: "Taramaları tek PDF'te birleştir — ücretsiz, hiçbir şey yüklenmez",
    h1: "Birkaç tarama, tek PDF",
    lead: "Başvurular pasaportu, hesap dökümünü ve belgeyi içeren tek bir dosya ister. Fotoğrafları istediğiniz sırayla ekleyin, bir boyut sınırı seçin, PDF tarayıcının içinde oluşsun. Belgeler cihazınızdan çıkmaz — hangi belgeler olduğunu düşününce mesele zaten tam da bu.",
    order: "Sayfalar bu sırayla çıkacak:",
    addMore: "Daha ekle",
    fitLabel: "Sayfa biçimi:",
    fitImage: "Görsele göre",
    fitA4: "A4 sayfa",
    target: "PDF şunun altında kalsın:",
    noLimit: "Sınırsız",
    run: "PDF oluştur",
    working: "Oluşturuluyor…",
    result: "Hazır:",
    missed: "Bu sınıra sığmadı. Daha büyük bir sınır deneyin ya da bir sayfayı çıkarıp ayrı gönderin.",
    download: "PDF indir",
    fileLabel: "PDF",
    up: "Yukarı",
    down: "Aşağı",
    remove: "Çıkar",
    whenToUse: "Bu ne zaman gerekir",
    whenToUseBody: "Konsolosluklar, üniversiteler ve ev sahipleri tek bir PDF ister ve ona boyut sınırı koyar. Birleştirdiğiniz sayfalar pasaportlar, hesap dökümleri ve belgelerdir; başka her dönüştürücü ise işe tam bunları yüklemenizi isteyerek başlar. Burada dosya kendi tarayıcınızda oluşur ve başka hiçbir yerde kopyası bulunmaz.",
  },

  sigPage: {
    title: "Form için imza fotoğrafı — ölçüyü ve KB'ı ayarlayın, ücretsiz",
    h1: "İmzayı yüklemeye hazırlayın",
    lead: "İmzanızı beyaz kâğıda atıp fotoğraflayın; burada kâğıt temizlenir, çerçeve mürekkebe göre kırpılır ve boyut formun istediğine ayarlanır. Her şey tarayıcıda çalışır, imza cihazınızdan çıkmaz.",
    threshold: "Mürekkep eşiği",
    thresholdHint: "Kâğıt temizlenene ve çizgiler bütün kalana kadar kaydırın. Çok düşükte ince uçlar kaybolur, çok yüksekte gölgeler kalır.",
    trim: "Mürekkebe göre kırp",
    transparent: "Saydam arka plan (PNG)",
    widthLabel: "Genişlik:",
    minKb: "En az:",
    maxKb: "En fazla:",
    noMin: "Alt sınır yok",
    result: "Sonuç:",
    noInk: "Yeterince koyu bir şey bulunamadı. Eşiği yükseltin ya da kâğıdı daha eşit ışıkta yeniden çekin.",
    tooSmall: "Formun istediği alt sınırın altında. Daha büyük bir genişlik deneyin — büyük görüntü daha çok bayt taşır.",
    tooBig: "Sınırın üstünde. Daha küçük bir genişlik deneyin.",
    download: "İndir",
    fileLabel: "İmza",
    whenToUse: "Neden ayrı bir sayfa",
    whenToUseBody: "İmza isteyen formlar hem piksel genişliğini hem de kilobayt cinsinden bir aralık verir; o aralığın tavanı kadar tabanı da vardır: temiz bir imza o kadar iyi sıkışır ki alt sınırın altına düşer ve 'çok küçük' diye geri çevrilir. Kuralın bu yarısını çoğu araç atlar, burada ise sürpriz değil bir düğmedir.",
  },

  autoFaq: {
    size: ({ doc }) => `${doc}: kaç santimetre, kaç inç?`,
    sizeA: ({ mm, cm, inch }) =>
      `${mm} mm, yani ${cm} cm ya da ${inch} inç. Bunlar aynı fotoğrafın üç ayrı söylenişi; ` +
      `önünüzdeki form hangi birimi istiyorsa onu kullanın.`,
    pixels: ({ doc }) => `${doc}: kaç piksel olmalı?`,
    pixelsA: ({ px, dpi }) =>
      `${px} piksel; baskı ölçüsünde bu ${dpi} dpi eder. Daha küçüğü baskıda bulanık çıkar.`,
    perSheet: ({ doc }) => `${doc}: bir sayfaya kaç adet sığar?`,
    perSheetA: ({ n, size }) =>
      `Bir A4 sayfasına ${size} ölçüsünde ${n} fotoğraf sığar. %100 ölçekte yazdırın, asla “sayfaya sığdır” seçeneğiyle değil.`,
    background: ({ doc }) => `${doc}: arka plan rengi ne olmalı?`,
    backgroundA: ({ bg }) =>
      `${bg}, düz ve eşit aydınlatılmış, başınızın arkasında gölge yok. Arkanızdaki duvar uygun ` +
      `değilse araç arka planı sizin için değiştirebilir.`,
    fileSize: ({ doc }) => `${doc}: hangi biçim ve boyutta olmalı?`,
    fileSizeA: ({ format, kb }) =>
      `${format}, en çok ${kb} KB. Buradaki dışa aktarma, gereken çözünürlüğün altına düşmeden ` +
      `bu sınırın içinde kalacak şekilde sıkıştırır.`,
    howFiled: ({ doc }: { doc: string }) => `${doc}: dosya olarak mı yükleniyor, basılı mı veriliyor?`,
    howFiledA: ({ route, form }: { route: string; form: string }) => `${route}${form}`,
    editing: ({ doc }: { doc: string }) => `${doc}: kurum düzenlenmiş fotoğraf kabul ediyor mu?`,
    checked: ({ doc }: { doc: string }) => `${doc}: bu sayfadan çıkan fotoğraf resmî olarak denetlendi mi?`,
    uploadFails: ({ form }) => `${form} fotoğraf yükleme sorunu: neden kabul etmiyor?`,
    uploadFailsA: ({ form, format, kb, px }) =>
      `${form}, ${format} olmayan her şeyi, ${kb} KB üzerindeki her şeyi ve ${px} pikselden küçük ` +
      `her şeyi geri çevirir. Buradan dışa aktarmak üçünü de sınırın içinde tutar. Dosya şartnameye ` +
      `uyuyorsa ve site yine hata veriyorsa, sorun onların hizmetinde, sizin fotoğrafınızda değil.`,
    covering: ({ doc }) => `${doc}: başörtüsü, türban veya başka bir örtüyle çekilebilir mi?`,
    coveringA: () =>
      `Evet. Dini sebeple her gün takılan başörtüsü kabul edilir; sıradan şapka edilmez. Yüz, çene ` +
      `ucundan alına kadar görünmeli, yüzün iki kenarı da açık olmalı ve üzerine gölge düşmemeli. ` +
      `Kumaş desensiz ve düz renk olsun, rengi de fondan farklı olsun: beyaz örtü beyaz fonun ` +
      `içinde kaybolur, Göç İdaresi de Kanada da tam bunu ayrıca uyarır. Buradaki palet, fonu ` +
      `kontrast bir renge çevirmenizi sağlar.`,
    coveringStatement:
      `Amerika ayrıca, örtünün her gün toplum içinde giyilen dini bir kıyafet olduğunu belirten ` +
      `imzalı bir not ister. Başvuruyla verilen bir cümledir, fotoğrafın kendisiyle ilgisi yoktur.`,
  },

  // Generated from the catalogue and presets.toml — see ../docText.ts.
  country: {},
  docTitle: {
    us_dv: "ABD DV Green Card çekilişi fotoğrafı",
  },
  docShort: {
    us_dv: "DV Green Card çekilişi",
    jp_passport_online: "Pasaport · online",
  },
  docNotes: {},
  pageTitle: {
    us_dv: "Green Card çekilişi DV-2027 fotoğrafı — 600×600 piksel, ücretsiz kontrol",
  },
  faq: {},
};

export default tr;
