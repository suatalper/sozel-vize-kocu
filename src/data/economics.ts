import type { Lesson } from "@/lib/types";
export const economics: Lesson[] = [
  {
    id: "e-temel",
    course: "ekonomi",
    title: "Ekonominin temeli ve amaçları",
    subtitle: "Kıtlık, seçim, mikro ve makro bakış",
    minutes: 6,
    sourceIds: ["e12"],
    locator: "1–2. hafta, s. 2 ve 7",
    sections: [
      {
        title: "Ekonomi neden var?",
        text: "İnsanların ihtiyaç ve istekleri, bunları karşılayacak kaynaklardan fazladır. Bu kıtlık, kaynakların nerede kullanılacağına ilişkin seçim gerektirir. Ekonomi; üretim, tüketim, değişim ve bölüşüm kararlarını inceler. Bir kaynak bir amaç için kullanıldığında başka bir kullanımından vazgeçilebilir.",
      },
      {
        title: "Mikro ve makro ekonomi",
        text: "Mikro ekonomi birey, hanehalkı, firma ve belirli piyasaların kararlarını ele alır. Bir firmanın fiyatlama kararı mikro konudur. Makro ekonomi toplam üretim, enflasyon, işsizlik ve dış denge gibi ekonominin bütününe ilişkin konulara bakar.",
      },
      {
        title: "Temel amaçlar",
        text: "Fiyat istikrarı, tam istihdam, ekonomik büyüme, adil gelir dağılımı, ekonomik serbestlik ve çevresel sürdürülebilirlik ders notundaki temel amaçlardır. Bir ekonomiyi yalnızca üretim artışıyla değerlendirmek, dağılımı ve çevresel maliyetleri gözden kaçırabilir.",
      },
    ],
    example:
      "Bir fabrikanın hangi ürünü üreteceği mikro; ülkedeki toplam işsizlik makro sorudur. Aynı olay iki düzeyde de incelenebilir.",
    pitfall:
      "Ekonomiyi yalnızca para veya borsa olarak tanımlama. Temel sorun kıt kaynakların alternatif kullanımlarıdır.",
    terms: [
      {
        term: "Kıtlık",
        definition:
          "Kaynakların tüm istekleri aynı anda karşılamaya yetmemesi.",
      },
      {
        term: "Mikro ekonomi",
        definition:
          "Birey, firma ve belirli piyasalar düzeyindeki kararların incelenmesi.",
      },
      {
        term: "Makro ekonomi",
        definition:
          "Ekonominin toplam üretim, enflasyon ve işsizlik gibi bütünsel değişkenlerinin incelenmesi.",
      },
    ],
    written: {
      prompt: "Mikro ve makro ekonomiyi örnek vererek ayır.",
      answer:
        "Mikro ekonomi tekil karar birimlerini ve piyasaları inceler; bir firmanın üretim seçimi buna örnektir. Makro ekonomi ülke düzeyindeki toplamları inceler; genel işsizlik ve enflasyon buna örnektir.",
      criteria: [
        "İnceleme düzeylerini ayırdım",
        "Her biri için uygun örnek verdim",
      ],
    },
  },
  {
    id: "e-arz",
    course: "ekonomi",
    title: "Arz, talep ve piyasa dengesi",
    subtitle: "Eğri üzerinde hareket mi, eğri kayması mı?",
    minutes: 8,
    sourceIds: ["e12", "demand", "pricecontrols"],
    locator: "1–2. hafta, s. 3–5; OpenStax 3.1 açıklama desteği",
    sections: [
      {
        title: "Temel ilişki",
        text: "Diğer koşullar sabitken malın kendi fiyatı yükseldiğinde talep edilen miktar genellikle azalır, arz edilen miktar artar. Talep bir fiyat-miktar ilişkisidir; talep edilen miktar ise belirli bir fiyatta satın alınmak istenen miktardır. Satın alma isteğinin yanında ödeme gücü de önemlidir.",
      },
      {
        title: "Denge ve dengesizlik",
        text: "Dengede alıcıların istediği miktar ile satıcıların sunduğu miktar eşittir. Denge üstündeki fiyat arz fazlasına, denge altındaki fiyat talep fazlasına yol açabilir. Bu sonuçlar diğer koşulların sabit kaldığı basit piyasa modeli içindir.",
      },
      {
        title: "Kayma ile hareketi ayır",
        text: "Malın kendi fiyatındaki değişim eğri üzerinde harekettir. Gelir, zevkler ve ilişkili malların fiyatları talebi; teknoloji ve girdi maliyetleri arzı kaydırabilir. Normal mallarda gelir artışı talebi artırır; bu sonuç her mal için otomatik değildir. Fiyat tavanı izin verilen en yüksek, fiyat tabanı en düşük fiyattır. Denge altında bağlayıcı tavan talep fazlası; denge üstünde bağlayıcı taban arz fazlası yaratabilir. Bağlayıcı olmayan bir sınır dengeyi değiştirmeyebilir.",
      },
    ],
    example:
      "Kahvenin kendi fiyatı düşerse talep eğrisinde hareket olur. Kahve modası yayılırsa aynı fiyat düzeylerinde daha çok kahve istenir ve talep eğrisi sağa kayar.",
    pitfall:
      "“Fiyat arttı, talep eğrisi sola kaydı” ifadesi çoğu temel soruda hatalıdır. Kendi fiyatı miktarı değiştirir.",
    compare: {
      left: "Eğri üzerinde hareket",
      right: "Eğri kayması",
      rows: [
        ["Neden", "Malın kendi fiyatı", "Fiyat dışındaki belirleyiciler"],
        ["Talepte örnek", "Malın ucuzlaması", "Tercihlerin değişmesi"],
        ["İfade", "Talep edilen miktar değişir", "Talep değişir"],
      ],
    },
    terms: [
      {
        term: "Ceteris paribus",
        definition:
          "İncelenen ilişki dışındaki koşulların sabit kabul edilmesi.",
      },
      {
        term: "Denge fiyatı",
        definition: "Arz edilen ve talep edilen miktarı eşitleyen fiyat.",
      },
      {
        term: "Arz fazlası",
        definition:
          "Belirli fiyatta arz edilen miktarın talep edilen miktarı aşması.",
      },
      {
        term: "Fiyat tavanı",
        definition: "Bir ürün için izin verilen en yüksek fiyat.",
      },
      {
        term: "Fiyat tabanı",
        definition: "Bir ürün için izin verilen en düşük fiyat.",
      },
    ],
    written: {
      prompt: "Talep artışı ile talep edilen miktar artışını ayır.",
      answer:
        "Talep artışı fiyat dışı bir etken nedeniyle eğrinin sağa kaymasıdır. Talep edilen miktar artışı ise malın kendi fiyatının düşmesiyle mevcut eğri üzerinde gerçekleşebilir.",
      criteria: ["Fiyat dışı etkeni belirttim", "Kayma ve hareketi ayırdım"],
    },
  },
  {
    id: "e-sistem",
    course: "ekonomi",
    title: "Ekonomik sistemler ve düşünürler",
    subtitle: "Smith, Keynes, Marx; piyasa, plan ve karma yapı",
    minutes: 6,
    sourceIds: ["e12", "e3"],
    locator: "1–2. hafta, s. 6; 3. hafta, s. 4",
    sections: [
      {
        title: "Üç farklı bakış",
        text: "Dersin karşılaştırmasında Smith serbest piyasa ve görünmez el; Keynes toplam talep yetersizliği karşısında kamunun dengeleyici rolü; Marx ise kapitalizmin sınıf ilişkileri ve içsel çelişkileriyle eşleştirilir. Bunlar düşünürlerin tüm eserlerinin özeti değil, ders düzeyinde ayrımlardır.",
      },
      {
        title: "Ekonomik sistemler",
        text: "Piyasa ekonomisinde özel girişim ve fiyat mekanizması, merkezi planlamada kamusal üretim ve tahsis kararları öne çıkar. Karma ekonomide kamu ile özel kesim birlikte yer alır; düzenleme, kamu yararı ve sosyal amaçlar piyasa mekanizmasıyla bir aradadır.",
      },
    ],
    example:
      "Devletin eğitim hizmeti sunarken özel şirketlerin de üretim yaptığı bir düzen, yalnızca kamu faaliyeti bulunduğu için merkezi planlı ekonomi sayılmaz.",
    pitfall:
      "Karma ekonomi “devlet ve özel kesimin tam yarı yarıya olması” demek değildir. Notlardaki saf modeller gerçek ülkelerin tüm ayrıntılarını açıklamaz.",
    terms: [
      {
        term: "Görünmez el",
        definition:
          "Bireysel kararların piyasa mekanizması aracılığıyla toplumsal sonuçlar oluşturmasını anlatan yaklaşım.",
      },
      {
        term: "Karma ekonomi",
        definition: "Kamu ve özel kesimin birlikte rol aldığı ekonomik düzen.",
      },
      {
        term: "Merkezi planlama",
        definition:
          "Üretim ve kaynak tahsisi kararlarında merkezi otoritenin belirleyici olduğu düzen.",
      },
    ],
    written: {
      prompt:
        "Keynesyen yaklaşımda ekonomik durgunluk karşısında devletin rolünü açıkla.",
      answer:
        "Toplam talep yetersiz kaldığında piyasanın kendiliğinden hızla tam istihdama dönmesi garanti görülmez. Kamu harcamaları ve vergiler gibi araçlarla talebi ve istihdamı destekleme düşüncesi öne çıkar.",
      criteria: [
        "Toplam talep bağlantısını kurdum",
        "Kamunun dengeleyici rolünü belirttim",
      ],
    },
  },
  {
    id: "e-fiyat",
    course: "ekonomi",
    title: "Enflasyon ve fiyat hareketleri",
    subtitle: "Deflasyon, dezenflasyon, stagflasyon",
    minutes: 7,
    sourceIds: ["e12", "inflation", "exam"],
    locator: "1–2. hafta, s. 10 ve 13; mevcut vize, soru 1 ve 6",
    sections: [
      {
        title: "Enflasyonun iki önemli koşulu",
        text: "Enflasyon fiyatlar genel düzeyindeki sürekli artıştır. Tek bir ürünün geçici pahalanması tek başına yeterli değildir. Talep enflasyonunda toplam talep baskısı, maliyet enflasyonunda girdi maliyetlerindeki artış öne çıkar.",
      },
      {
        title: "En çok karıştırılan ayrım",
        text: "Deflasyonda genel fiyat düzeyi düşer. Dezenflasyonda fiyat artış hızı azalır; enflasyon pozitif kaldığı sürece fiyatlar yükselmeyi sürdürür. Stagflasyon yüksek enflasyonun durgunluk ve zayıf istihdamla birlikte görülmesidir. Resesyon ise ekonomik faaliyette yaygın ve belirgin daralmayı anlatır; enflasyonun da yüksek olması zorunlu değildir.",
      },
      {
        title: "Gösterge türleri",
        text: "Manşet enflasyon genel tüketim sepetini, çekirdek göstergeler belirli oynak kalemler dışarıda bırakılarak temel eğilimi izlemeyi amaçlar. TÜFE tüketicinin ödediği fiyatlara, Yİ-ÜFE yurt içi sanayi üreticilerinin fiyatlarına odaklanır. Bunlar aynı sepeti ölçmez.",
      },
    ],
    example:
      "Fiyatların daha yavaş yükselmesi dezenflasyondur. Fiyatların genel olarak gerilemesi deflasyondur. İkisinde de “azalma” sözü geçse de azalan değişken farklıdır.",
    pitfall:
      "Enflasyonun düşmesini fiyatların eski düzeyine dönmesi olarak yorumlama.",
    compare: {
      left: "Deflasyon",
      right: "Dezenflasyon",
      rows: [
        ["Azalan", "Genel fiyat düzeyi", "Fiyat artış hızı"],
        ["Fiyat yönü", "Düşer", "Pozitif enflasyonda artmaya devam eder"],
      ],
    },
    terms: [
      {
        term: "Deflasyon",
        definition: "Fiyatlar genel düzeyinin sürekli düşmesi.",
      },
      {
        term: "Dezenflasyon",
        definition: "Enflasyonun, yani fiyat artış hızının azalması.",
      },
      {
        term: "Stagflasyon",
        definition: "Enflasyon ile ekonomik durgunluğun birlikte görülmesi.",
      },
      {
        term: "Resesyon",
        definition: "Ekonomik faaliyette yaygın ve belirgin daralma.",
      },
    ],
    written: {
      prompt:
        "Dezenflasyon yaşayan bir ekonomide fiyatlar neden hâlâ artabilir?",
      answer:
        "Dezenflasyon fiyat düzeyinin değil artış hızının düşmesidir. Enflasyon pozitif kaldığında artış daha yavaş olsa da fiyat düzeyi yükselir.",
      criteria: ["Düzey ile hızı ayırdım", "Pozitif enflasyon koşulunu yazdım"],
    },
  },
  {
    id: "e-istihdam",
    course: "ekonomi",
    title: "İstihdam, büyüme ve gelir dağılımı",
    subtitle: "İşgücü, GSYH ve Gini katsayısını yorumla",
    minutes: 7,
    sourceIds: ["e12"],
    locator: "1–2. hafta, s. 7, 14, 17 ve 22",
    sections: [
      {
        title: "İşgücü kimlerden oluşur?",
        text: "İşgücü, istihdam edilenler ile işsizlerden oluşur. Çalışmayan herkes işsiz değildir; iş arama ve çalışmaya hazır olma gibi ölçütler önemlidir. Bir öğrenci de bu koşullara göre istihdamda, işsiz veya işgücü dışında olabilir. Öğrenci olmak tek başına işgücü dışında olmayı gerektirmez.",
      },
      {
        title: "Büyüme ve üretim",
        text: "GSYH ülkenin ekonomik sınırları içinde belirli dönemde üretilen nihai mal ve hizmetlerin değerini ölçer. Üretimin reel olarak artması ekonomik büyümeyi ifade eder. Yalnızca fiyatların artması üretim hacminin büyüdüğünü göstermez. Kişi başına ortalama gelir de gelirin herkese eşit dağıldığı anlamına gelmez.",
      },
      {
        title: "Gelir dağılımı",
        text: "Gini katsayısının sıfıra yaklaşması daha eşit, bire yaklaşması daha eşitsiz dağılımı anlatır. Lorenz eğrisi, nüfusun birikimli payları ile gelirin birikimli paylarını ilişkilendirir. Büyüme ve adil bölüşüm farklı değerlendirme boyutlarıdır.",
      },
    ],
    example:
      "Üretim artarken gelir artışının küçük bir grupta toplanması mümkündür. Bu nedenle büyüme ile gelir eşitliği aynı kavram değildir.",
    pitfall:
      "Notlardaki “tam istihdamda işsiz kalmaz” cümlesini mutlak kural olarak ezberleme. Tam istihdamın standart anlamı konjonktürel işsizliğin bulunmamasıdır; geçiş işsizliği sürebilir.",
    terms: [
      {
        term: "İşgücü",
        definition: "İstihdam edilenler ile işsizlerin toplamı.",
      },
      {
        term: "GSYH",
        definition:
          "Ekonomik sınırlar içinde bir dönemde üretilen nihai mal ve hizmetlerin değeri.",
      },
      {
        term: "Gini katsayısı",
        definition:
          "Gelir dağılımı eşitsizliğini gösteren; sıfıra yaklaştıkça eşitliği artan gösterge.",
      },
    ],
    written: {
      prompt: "Çalışmayan herkes neden işsiz sayılmaz?",
      answer:
        "İşsiz tanımı çalışmamanın yanında iş arama ve çalışmaya hazır olma ölçütlerini içerir. Bu koşulları taşımayan kişiler işgücü dışında olabilir.",
      criteria: ["İş aramayı belirttim", "İşgücü dışı ayrımını yaptım"],
    },
  },
  {
    id: "e-dis",
    course: "ekonomi",
    title: "Dış denge ve döviz kuru",
    subtitle: "Cari açık, dış ticaret açığı, kur rejimleri",
    minutes: 6,
    sourceIds: ["e12", "euro"],
    locator: "1–2. hafta, s. 13, 23, 30 ve 35; ECB kavram desteği",
    sections: [
      {
        title: "Cari denge daha geniştir",
        text: "Dış ticaret dengesi mal ihracatı ile mal ithalatını karşılaştırır. Cari işlemler dengesi bunların yanında hizmetler ile birincil ve ikincil gelirleri içerir. Bu yüzden mal ticareti açığı varken hizmet gelirlerinin katkısı cari açığı azaltabilir.",
      },
      {
        title: "Kur rejimleri",
        text: "Sabit kurda resmi otorite kur düzeyi veya pariteyi belirler ve sürdürmeye çalışır. Dalgalı kurda değer piyasa arz ve talebiyle oluşur. Müdahaleli dalgalanmada otorite piyasaya müdahale edebilir. Sabit kur tek başına bütün döviz işlemlerinin izinle yapılması anlamına gelmez.",
      },
      {
        title: "Devalüasyon ve revalüasyon",
        text: "Sabit veya yönetilen kur bağlamında resmi değer düşürme devalüasyon, resmi değer yükseltme revalüasyondur. Dalgalı kurdaki piyasa hareketlerine genel olarak değer kaybı veya değer kazanımı demek daha doğrudur. Moratoryum borç ödemelerinin yapılamayacağının açıklanması ve ertelenmesi bağlamında kullanılır; kur veya fiyat göstergesi değildir.",
      },
      {
        title: "Avro Bölgesi ile AB aynı mı?",
        text: "Avro Bölgesi ortak para birimi olarak avroyu benimseyen AB üyelerinden oluşur. AB üyeliği ile avro kullanımı aynı şey değildir. AB üyesi olmadan avro kullanan yerler de bulunur; para birimini kullanmak tek başına Avro Bölgesi üyeliği sağlamaz.",
      },
    ],
    example:
      "Turizm geliri cari işlemler hesabının hizmetler bölümündedir. Yalnızca mal dış ticareti hesabını incelemek turizmin katkısını göstermez.",
    pitfall:
      "Cari açık ile bütçe açığını karıştırma: biri dış ekonomik işlemler, diğeri kamu gelir ve giderleriyle ilgilidir.",
    terms: [
      {
        term: "Cari açık",
        definition:
          "Cari işlemler hesabındaki giderlerin gelirlerden fazla olması.",
      },
      {
        term: "Devalüasyon",
        definition:
          "Resmi otoritenin sabit veya yönetilen kur bağlamında ulusal paranın dış değerini düşürmesi.",
      },
      {
        term: "Dalgalı kur",
        definition:
          "Döviz kurunun esas olarak piyasa arz ve talebiyle oluştuğu rejim.",
      },
      {
        term: "Moratoryum",
        definition:
          "Borçların ödenemeyeceğinin açıklanması ve ödemelerin ertelenmesi durumu.",
      },
      {
        term: "Avro Bölgesi",
        definition:
          "Ortak para birimi avroyu benimseyen Avrupa Birliği üyelerinin oluşturduğu alan.",
      },
    ],
    written: {
      prompt: "Cari açık ile dış ticaret açığının kapsamını karşılaştır.",
      answer:
        "Dış ticaret açığı mal ticaretine ilişkindir. Cari açık ise mal ve hizmet ticareti ile birincil ve ikincil gelirleri kapsayan cari hesabın sonucudur; kapsamı daha geniştir.",
      criteria: [
        "Mal ticaretini belirttim",
        "Hizmet ve gelir kalemlerini ekledim",
      ],
    },
  },
  {
    id: "e-politika",
    course: "ekonomi",
    title: "Ekonomi politikası araçları",
    subtitle: "Para, maliye ve heterodoks uygulamalar",
    minutes: 6,
    sourceIds: ["e3", "e12"],
    locator: "3. hafta, s. 1–3; 1–2. hafta, s. 8",
    sections: [
      {
        title: "Para ve maliye politikası",
        text: "Vergiler, kamu harcamaları ve kamu borçlanması maliye politikasının araçlarıdır. Merkez bankasının faiz, açık piyasa işlemleri ve zorunlu karşılık uygulamaları para politikasıyla ilgilidir. Aynı ekonomik hedef için farklı kurumların farklı araçları olabilir.",
      },
      {
        title: "Ortodoks ve heterodoks",
        text: "Notta ortodoks politika genel kabul gören geleneksel araçları; heterodoks politika bunların dışındaki uygulamaları ifade eder. Ücret ve fiyat dondurmaları gelirler politikasına örnektir. Sınıflandırma bağlama göre değişebilir; etiket tek başına başarı veya başarısızlık kanıtı değildir.",
      },
      {
        title: "Dış ticaret ve program",
        text: "Gümrük tarifesi fiyatı vergi yoluyla etkiler, kota miktarı sınırlar. İhracat teşvikleri dış ticaret araçlarındandır. Orta Vadeli Program, çok yıllı ekonomik hedef ve politika önceliklerini ortaya koyar; hedef gerçekleşmiş sonuç değildir.",
      },
    ],
    example:
      "Kamu harcamasının artırılması maliye politikasıdır. Merkez bankasının piyasadan likidite çekmesi para politikasıdır.",
    pitfall:
      "Her faiz kararını vergi veya kamu harcaması aracı sanma. Ayrıca program hedeflerini gerçekleşmiş veri gibi ezberleme.",
    terms: [
      {
        term: "Maliye politikası",
        definition:
          "Kamu harcamaları, vergiler ve borçlanmayla ekonomiyi etkileme.",
      },
      {
        term: "Para politikası",
        definition:
          "Merkez bankasının para ve finansman koşullarını araçlarıyla etkilemesi.",
      },
      {
        term: "Kota",
        definition: "İthalat gibi bir faaliyete getirilen miktar sınırlaması.",
      },
    ],
    written: {
      prompt: "Para ve maliye politikasını araç örnekleriyle ayır.",
      answer:
        "Maliye politikasında kamu harcamaları ve vergiler; para politikasında merkez bankası faizi, açık piyasa işlemleri ve karşılıklar kullanılır.",
      criteria: ["Maliye aracı verdim", "Para politikası aracı verdim"],
    },
  },
  {
    id: "e-piyasa",
    course: "ekonomi",
    title: "Piyasa türleri",
    subtitle: "Monopol ile monopsonu artık karıştırma",
    minutes: 5,
    sourceIds: ["e3", "exam"],
    locator: "3. hafta, s. 5; mevcut vize, soru 3",
    sections: [
      {
        title: "Önce hangi tarafı saydığını bul",
        text: "Monopol tek satıcı, monopson tek alıcıdır. Duopol iki, oligopol az sayıda satıcıyı anlatır. İki yanlı tekelde tek alıcı ve tek satıcı karşı karşıyadır. Piyasa türünü seçmeden önce sorunun alıcıya mı satıcıya mı odaklandığını belirle.",
      },
      {
        title: "Çok sayıda firma her zaman tam rekabet değildir",
        text: "Tam rekabet modelinde çok sayıda alıcı ve satıcı, homojen ürün, bilgiye erişim ve serbest giriş-çıkış varsayımları vardır. Monopolcü rekabette çok sayıda firma bulunur fakat ürünler farklılaştırılmıştır.",
      },
    ],
    example:
      "Bir bölgede çok sayıda üreticinin ürününü satın alan tek işleyici varsa alıcı tarafı bakımından monopson düşünülebilir.",
    pitfall:
      "“Tek” kelimesini görünce otomatik monopol deme; tek olanın alıcı mı satıcı mı olduğuna bak.",
    compare: {
      left: "Monopol",
      right: "Monopson",
      rows: [
        ["Belirleyici", "Tek satıcı", "Tek alıcı"],
        ["Odak", "Satış tarafı", "Satın alma tarafı"],
      ],
    },
    terms: [
      { term: "Monopol", definition: "Tek satıcının bulunduğu piyasa." },
      { term: "Monopson", definition: "Tek alıcının bulunduğu piyasa." },
      {
        term: "Monopolcü rekabet",
        definition:
          "Çok sayıda firmanın farklılaştırılmış ürünlerle rekabet ettiği piyasa.",
      },
    ],
    written: {
      prompt: "Tam rekabet ile monopolcü rekabetin temel farkını açıkla.",
      answer:
        "İkisinde de çok sayıda firma olabilir. Tam rekabette ürün homojen kabul edilir; monopolcü rekabette ürün farklılaştırması vardır.",
      criteria: [
        "Firma sayısını tek ölçüt yapmadım",
        "Ürün farklılaştırmasını belirttim",
      ],
    },
  },
  {
    id: "e-yatirim",
    course: "ekonomi",
    title: "Mühendislik kararları ve yatırım",
    subtitle: "Alternatifleri hangi temelde karşılaştırırız?",
    minutes: 6,
    sourceIds: ["e4"],
    locator: "4. hafta, s. 1–6 ve 9–11",
    sections: [
      {
        title: "Teknik olarak yapılabilir olmak yeterli mi?",
        text: "Mühendislik ekonomisi teknik alternatiflerin ekonomik sonuçlarını sistematik biçimde karşılaştırır. Kirala-satın al, yenile-kullanmaya devam et, otomasyon veya kapasite artırımı bu kararlar arasındadır. Bir çözüm teknik açıdan iyi olsa da kaynak sınırlarına ve ekonomik amaçlara uymayabilir.",
      },
      {
        title: "Karar süreci ve parametreler",
        text: "Problem tanımı, uygun alternatifleri araştırma, analiz ve seçim temel adımlardır. Yatırım tutarı ilk harcamayı, ekonomik ömür beklenen ekonomik hizmet süresini, hurda değeri dönem sonu değerini belirtir. İşletme giderleri ile gelirlerin zamanlaması da değerlendirilir.",
      },
      {
        title: "Reel ve mali yatırım",
        text: "Reel yatırım üretim kapasitesine katkı veren tesis ve makine gibi varlıklara yönelir. Mali yatırım finansal varlıklara yönelir. Alternatiflerin uygulanabilir olması, ortak ölçütle karşılaştırılması ve risklerinin düşünülmesi gerekir. Hiçbir değişiklik yapmama seçeneği de ilgili olduğunda bir alternatiftir.",
      },
    ],
    example:
      "Ucuz makinenin bakım gideri ve duruşları yüksek olabilir. Sadece satın alma bedeline bakmak ekonomik karşılaştırmayı eksik bırakır.",
    pitfall:
      "Muhasebe kârı ile nakit girişini eşitleme. Gelirin kaydedildiği an ile tahsilat zamanı farklı olabilir.",
    terms: [
      {
        term: "Ekonomik ömür",
        definition:
          "Bir yatırımın ekonomik açıdan hizmet vermesinin beklendiği süre.",
      },
      {
        term: "Hurda değeri",
        definition:
          "Varlığın analiz dönemi veya ekonomik ömrü sonundaki tahmini satış değeri.",
      },
      {
        term: "Reel yatırım",
        definition:
          "Üretim kapasitesine katkı sağlayan fiziksel varlıklara yönelik yatırım.",
      },
    ],
    written: {
      prompt: "Bir makine seçiminde ilk fiyat dışında hangi bilgileri ararsın?",
      answer:
        "Ekonomik ömür, bakım ve işletme giderleri, gelir veya tasarruf etkisi, dönem sonu değeri, nakit akışlarının zamanı ve riskler değerlendirilmelidir.",
      criteria: [
        "Dönemlik maliyetleri yazdım",
        "Ömür ve dönem sonu değerini düşündüm",
        "Zaman ve riski ekledim",
      ],
    },
  },
  {
    id: "e-risk",
    course: "ekonomi",
    title: "Risk, belirsizlik ve performans",
    subtitle: "Duyarlılık analizi; verimlilik, ekonomiklik, kârlılık",
    minutes: 6,
    sourceIds: ["e4"],
    locator: "4. hafta, s. 7–8 ve 12",
    sections: [
      {
        title: "Risk ile belirsizlik",
        text: "Ders notunun ayrımında riskte olasılıklar tanımlanabilir; belirsizlikte bunları güvenilir biçimde atamak mümkün olmayabilir. Gerçek sonucun beklenenden sapması yatırım kararını etkiler. Daha yüksek riskin daha yüksek beklenen getiri gerektirmesi, gerçekleşecek kazancı garanti etmez.",
      },
      {
        title: "Duyarlılık ne sorar?",
        text: "Duyarlılık analizi bir girdi veya varsayım değiştiğinde sonucun ne kadar ve hangi yönde değiştiğini inceler. Karar belirli bir varsayıma çok bağlıysa dikkat oraya yöneltilir. Analiz belirsizliği yok etmez ve tek başına geleceğin olasılığını hesaplamaz.",
      },
      {
        title: "Üç performans ölçütü",
        text: "Verimlilik çıktı ile girdi ilişkisini; ekonomiklik çıktı ve girdilerin parasal değerleri arasındaki ilişkiyi; kârlılık net kârın kullanılan sermayeyle ilişkisini ele alır. Fiziksel üretim artışı maliyet ve fiyat etkileri nedeniyle aynı oranda kâr artışı yaratmayabilir.",
      },
    ],
    example:
      "Üretim artmasına rağmen enerji giderleri ve satış fiyatı değiştiyse daha verimli bir işletme daha az kârlı olabilir.",
    pitfall:
      "“Riskli yatırım kesin daha çok kazandırır” yanlıştır. Beklenen getiri ile gerçekleşen sonucu ayır.",
    terms: [
      {
        term: "Duyarlılık analizi",
        definition:
          "Varsayımlardaki değişimin karar sonucuna etkisini inceleme.",
      },
      {
        term: "Verimlilik",
        definition: "Üretilen çıktı ile kullanılan girdinin ilişkisi.",
      },
      {
        term: "Kârlılık",
        definition: "Net kârın kullanılan sermayeyle ilişkisi.",
      },
    ],
    written: {
      prompt: "Duyarlılık analizi ne işe yarar, neyi garanti etmez?",
      answer:
        "Girdi ve varsayım değişimlerinin sonuç üzerindeki etkisini gösterir. Kritik değişkenleri fark ettirir; geleceği kesinleştirmez ve riski tamamen ortadan kaldırmaz.",
      criteria: [
        "Girdi-sonuç bağlantısını kurdum",
        "Garanti vermediğini belirttim",
      ],
    },
  },
  {
    id: "e-zaman",
    course: "ekonomi",
    title: "Paranın zaman değeri ve eşdeğerlik",
    subtitle: "Aynı tutar, farklı zaman, farklı ekonomik değer",
    minutes: 6,
    sourceIds: ["e4", "exam"],
    locator: "4. hafta, s. 14–20; mevcut vize, soru 5 ve 7",
    sections: [
      {
        title: "Zaman neden değer yaratır?",
        text: "Bugünkü para hemen kullanılabilir, yatırım getirisi sağlayabilir ve gelecekteki ödemelerin taşıdığı riskten kaçınma imkânı verebilir. Bu nedenle farklı tarihlerdeki nakit akışları doğrudan toplanarak sağlıklı karşılaştırılamaz; ortak bir tarihe göre değerlendirilir.",
      },
      {
        title: "Ekonomik eşdeğerlik",
        text: "Tutar ve ödeme zamanları farklı iki nakit akışı, belirli bir faiz oranı ve değerlendirme tarihi altında aynı ekonomik değeri taşıyabilir. Eşdeğerlik koşullara bağlıdır; sadece toplam nominal tutarların eşitliği değildir.",
      },
      {
        title: "Nakit akışını tanı",
        text: "Tek ödeme bir defalık tutardır. Anüite eşit zaman aralıklarında eşit ödemedir. Doğrusal artımlı seride ardışık tutarlar sabit miktarda, geometrik artımlı seride sabit oranda değişir. Düzenli bir örüntüsü olmayan akış düzensiz seridir. Giriş ve çıkış, seçilen kişinin veya işletmenin bakış açısına bağlıdır.",
      },
    ],
    example:
      "Bir kira taksitinin ödeyen için nakit çıkışı, ev sahibi için nakit girişi olması gibi, işaretler kimin açısından baktığına göre değişir.",
    pitfall:
      "Her düzenli ödemeye anüite deme. Hem zaman aralıkları hem de tutarlar eşit olmalıdır.",
    terms: [
      {
        term: "Ekonomik eşdeğerlik",
        definition:
          "Farklı nakit akışlarının belirli faiz ve tarih altında aynı ekonomik değeri taşıması.",
      },
      {
        term: "Anüite",
        definition: "Eşit aralıklarla yapılan eşit tutarlı ödemeler dizisi.",
      },
      {
        term: "Doğrusal artımlı seri",
        definition: "Ardışık ödeme tutarlarının sabit miktarda değiştiği seri.",
      },
      {
        term: "Geometrik artımlı seri",
        definition: "Ardışık ödeme tutarlarının sabit oranda değiştiği seri.",
      },
    ],
    written: {
      prompt: "Ekonomik eşdeğerliği hesaplama yapmadan açıkla.",
      answer:
        "Tutarları veya tarihleri farklı iki nakit akışı, seçilen faiz oranında aynı tarihe taşındığında aynı değeri veriyorsa eşdeğerdir. Koşullar değiştiğinde eşdeğerlik de değişebilir.",
      criteria: [
        "Ortak değerlendirme tarihini belirttim",
        "Faiz oranına bağlılığı yazdım",
        "Nominal toplamla karıştırmadım",
      ],
    },
  },
  {
    id: "e-faiz",
    course: "ekonomi",
    title: "Faiz türleri ve iskonto",
    subtitle: "Nominal, reel, efektif; basit ve bileşik",
    minutes: 7,
    sourceIds: ["e12", "e5", "exam"],
    locator: "1–2. hafta, s. 36; 5. hafta, s. 2–3, 16, 18 ve 21; vize 2 ve 4",
    sections: [
      {
        title: "Üç ayrı soruya üç kavram",
        text: "Nominal faiz ilan edilen oranı ifade eder. Reel faiz satın alma gücü açısından enflasyondan arındırılmış getiriyi anlatır. Efektif faiz belirtilen dönem boyunca bileşikleşmenin etkisini içeren gerçekleşen eşdeğer orandır. Reel ile efektif aynı düzeltme değildir.",
      },
      {
        title: "Faiz işleyişi",
        text: "Basit faizde faiz başlangıç anaparası üzerinden yürür. Bileşik faizde oluşan faiz anaparaya eklenerek sonraki devrelerde de getiri veya maliyet doğurur. Süre toplam bekleme zamanı, devre ise faiz işleme aralığıdır. Pozitif faiz ve yılda birden fazla bileşikleşme olduğunda yıllık efektif oran yıllık nominal oranı aşar.",
      },
      {
        title: "Risk ve iskonto",
        text: "Ödenmeme, likidite, vade belirsizliği ve beklenen enflasyon faiz koşullarını etkiler. Bu etkiler diğer koşullar sabitken yorumlanır. İskonto gelecekteki bir alacağın bugünkü karşılığını ele alır: iç iskontoda bugünkü değer yaklaşımı, dış iskontoda nominal tutar üzerinden kesinti öne çıkar.",
      },
    ],
    example:
      "Bir oranı enflasyondan arındırmak reel faizle; yıl içi faize faiz etkisini yansıtmak efektif faizle ilgilidir.",
    pitfall:
      "“Efektif faiz her koşulda nominalden büyüktür” deme. Eşit karşılaştırma dönemi, pozitif faiz ve bileşikleşme sıklığı koşullarına bak.",
    compare: {
      left: "Reel faiz",
      right: "Efektif faiz",
      rows: [
        [
          "Dikkate aldığı",
          "Enflasyon / satın alma gücü",
          "Dönem içi bileşikleşme",
        ],
        [
          "Sorduğu",
          "Gerçek alım gücü getirisi nedir?",
          "Aynı dönem için bileşik etki nedir?",
        ],
      ],
    },
    terms: [
      {
        term: "Reel faiz",
        definition:
          "Enflasyondan arındırılmış, satın alma gücü açısından faiz.",
      },
      {
        term: "Efektif faiz",
        definition:
          "Bir dönem boyunca bileşikleşmenin etkisini içeren eşdeğer faiz oranı.",
      },
      {
        term: "Bileşik faiz",
        definition:
          "Önceki devrede oluşan faizin de sonraki devrelerin hesabına katılması.",
      },
    ],
    written: {
      prompt: "Reel ve efektif faiz neden birbirinin yerine kullanılamaz?",
      answer:
        "Reel faiz enflasyon etkisini, efektif faiz bileşikleşmenin etkisini ele alır. Bir faiz oranı hem bileşik etkiye göre hem satın alma gücüne göre ayrı ayrı değerlendirilebilir.",
      criteria: [
        "Enflasyonu reel faizle bağladım",
        "Bileşikleşmeyi efektif faizle bağladım",
      ],
    },
  },
];
