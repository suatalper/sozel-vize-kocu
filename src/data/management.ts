import type { Lesson } from "@/lib/types";
export const management: Lesson[] = [
  {
    id: "y-temel",
    course: "yonetim",
    title: "Yönetim, yönetici ve örgüt",
    subtitle: "Amaç, kaynak, etkinlik ve verimlilik",
    minutes: 5,
    supplemental: true,
    sourceIds: ["y", "basics", "skills"],
    locator: "İzlence 001, hafta 1; eksik anlatım OpenStax ile tamamlandı",
    sections: [
      {
        title: "Yönetimin konusu",
        text: "Yönetim ortak amaçlara ulaşmak için insanlarla birlikte kaynakları planlama, örgütleme, yöneltme ve kontrol etme sürecidir. Örgüt ortak amaca yönelik iş birliği yapısıdır; yönetici ise bu sürecin sorumluluğunu üstlenir. Örgüt ile örgütleme aynı şey değildir: biri yapı, diğeri yapıyı oluşturma sürecidir.",
      },
      {
        title: "Düzey ve beceri",
        text: "Üst yönetim genel yön ve stratejiye, orta yönetim birimlerin eşgüdümüne, ilk kademe günlük işlerin yürütülmesine ağırlık verir. Teknik beceri işin yöntem ve araçlarını; insani beceri insanlarla çalışmayı; kavramsal beceri bütünü ve ilişkileri görmeyi anlatır. İnsani beceri her düzeyde önemlidir.",
      },
      {
        title: "Başarıyı iki açıdan düşün",
        text: "Etkinlik amaçlara ulaşma derecesidir. Verimlilik kullanılan kaynak ile elde edilen çıktı ilişkisine odaklanır. Hedefe ulaşmak için gereksiz kaynak tüketmek veya çok hızlı biçimde yanlış hedefe yönelmek farklı başarısızlık biçimleridir.",
      },
    ],
    example:
      "Yanlış ürünün üretimini hızlandırmak verimlilik göstergesini iyileştirebilir; müşterinin ihtiyacı karşılanmıyorsa amaç bakımından etkinlik düşüktür.",
    pitfall:
      "Üst yöneticinin teknik bilgiyi hiç kullanmadığını veya alt yöneticinin hiç kavramsal beceriye ihtiyaç duymadığını söyleme. Değişen şey ağırlıktır.",
    terms: [
      {
        term: "Yönetim",
        definition:
          "Ortak amaçlara ulaşmak için insan ve diğer kaynakları yönlendirme süreci.",
      },
      { term: "Etkinlik", definition: "Belirlenen amaçlara ulaşma derecesi." },
      {
        term: "Kavramsal beceri",
        definition:
          "Örgütü bir bütün olarak ve çevresiyle ilişkileri içinde görebilme.",
      },
    ],
    written: {
      prompt: "Etkin ve verimli olmayı bir örnekle ayır.",
      answer:
        "Etkinlik hedefe ulaşmayı, verimlilik kaynak-çıktı ilişkisini anlatır. Doğru ürünü zamanında üretmek etkinliğe; bunu daha az kaynak israfıyla yapmak verimliliğe örnektir.",
      criteria: [
        "Hedefi etkinlikle ilişkilendirdim",
        "Kaynak kullanımını verimlilikle ilişkilendirdim",
      ],
    },
  },
  {
    id: "y-roller",
    course: "yonetim",
    title: "Yöneticinin rolleri",
    subtitle: "Mintzberg’in üç rol grubu",
    minutes: 5,
    supplemental: true,
    sourceIds: ["y", "roles"],
    locator: "İzlence 001, hafta 1; OpenStax 1.2",
    sections: [
      {
        title: "Kişiler arası roller",
        text: "Temsilci rolü törensel ve simgesel görevlerdir. Lider rolü çalışanları yönlendirme ve geliştirmeyi, bağlantı kurucu rolü örgüt içi ve dışı ilişkiler ağını sürdürmeyi içerir.",
      },
      {
        title: "Bilgi rolleri",
        text: "İzleyici çevreden bilgi toplar. Bilgi yayıcı bu bilgiyi örgüt içine aktarır. Sözcü örgüt adına dışarıya bilgi verir. Bilginin yönü sorularda ayırt edici ipucudur.",
      },
      {
        title: "Karar rolleri",
        text: "Girişimci iyileştirme başlatır; kriz çözücü beklenmedik aksamalara yanıt verir; kaynak dağıtıcı sınırlı kaynakları paylaştırır; müzakereci görüşmelerde örgütü temsil eder. Aynı yönetici farklı anlarda farklı rolleri üstlenebilir.",
      },
    ],
    example:
      "Yönetici basına açıklama yaparken sözcü, bölüm bütçesini paylaştırırken kaynak dağıtıcı rolündedir.",
    pitfall:
      "Lider bir yönetici rolüdür; tüm rollerin yerine geçen tek rol değildir. Dışarıya bilgi verme ile içeride bilgi yaymayı ayır.",
    terms: [
      {
        term: "Sözcü rolü",
        definition: "Örgüt adına dış taraflara bilgi aktarma.",
      },
      {
        term: "İzleyici rolü",
        definition: "Örgüt ve çevresi hakkında bilgi toplama.",
      },
      {
        term: "Kaynak dağıtıcı rolü",
        definition:
          "Sınırlı kaynakların nerede ve kimlerce kullanılacağına karar verme.",
      },
    ],
    written: {
      prompt: "Bilgi yayıcı ve sözcü rollerinin farkı nedir?",
      answer:
        "Bilgi yayıcı bilgiyi örgüt içindeki kişilere aktarır. Sözcü ise örgütü temsilen dış taraflara açıklama yapar.",
      criteria: [
        "İçeriye bilgi akışını belirttim",
        "Dışarıya bilgi akışını belirttim",
      ],
    },
  },
  {
    id: "y-plan",
    course: "yonetim",
    title: "Planlama",
    subtitle: "Nereye, nasıl ve hangi kaynaklarla?",
    minutes: 6,
    supplemental: true,
    sourceIds: ["y", "plans"],
    locator: "İzlence 001, hafta 2; OpenStax 17.2",
    sections: [
      {
        title: "Planlama ne yapar?",
        text: "Planlama istenen sonucu ve o sonuca götürecek eylemleri önceden belirler. Mevcut durumu anlama, amaç belirleme, alternatifleri inceleme, uygun yolu seçme ve destekleyici planları hazırlama adımları birbiriyle ilişkilidir.",
      },
      {
        title: "Plan ile uygulama bağlantısı",
        text: "Planlama belirsizliği tamamen ortadan kaldırmaz; kararları tutarlı hale getirmeye yardım eder. Uygulamadan gelen geri bildirim planın gözden geçirilmesini gerektirebilir. Planın başarısını değerlendirmek için amaçların ve ölçütlerin yeterince açık olması gerekir.",
      },
    ],
    example:
      "“Daha iyi olacağız” yerine “teslimat gecikmelerini izleyip sorumlu ekip ve takvim belirleyeceğiz” ifadesi eyleme daha açık bir plandır.",
    pitfall:
      "Plan yapmayı planın kesin gerçekleşmesiyle eşitleme. Planlama ve kontrol birbirini besler.",
    terms: [
      { term: "Amaç", definition: "Ulaşılmak istenen sonuç veya durum." },
      {
        term: "Alternatif",
        definition: "Aynı amaca yönelen olası eylem yollarından biri.",
      },
      {
        term: "Geri bildirim",
        definition:
          "Uygulama sonuçlarının yeni karar ve düzeltmelerde kullanılmak üzere geri dönmesi.",
      },
    ],
    written: {
      prompt: "Planlama ile kontrol arasında nasıl bir ilişki vardır?",
      answer:
        "Planlama amaç ve ölçütleri belirler. Kontrol gerçekleşen sonuçları bunlarla karşılaştırır; elde edilen bilgi düzeltme ve yeni planlama için kullanılır.",
      criteria: [
        "Planın ölçüt sağladığını yazdım",
        "Kontrolün geri bildirim ürettiğini yazdım",
      ],
    },
  },
  {
    id: "y-orgut",
    course: "yonetim",
    title: "Örgütleme ve tasarım ilkeleri",
    subtitle: "İş, yetki, sorumluluk ve denge",
    minutes: 8,
    sourceIds: ["y", "structure"],
    locator:
      "Fotoğraf 002–004, 006, 008, 021 ve 023; ilke açıklamaları öğretici örneklerle açıldı",
    sections: [
      {
        title: "Yapıyı kurmak",
        text: "Örgütleme; amaç için yapılacak işleri belirleme, benzer işleri gruplama, gerekli insanları yerleştirme ve yetki-sorumluluk ilişkilerini kurmadır. İşbölümü uzmanlaşmayı, hiyerarşi kimin kime bağlı olduğunu açıklar. Yapı hem görevleri hem bunlar arasındaki ilişkiyi içermelidir.",
      },
      {
        title: "Karıştırılan ilkeler",
        text: "Amaç birliği faaliyetlerin ortak hedefe yönelmesidir. Emir-komuta birliği bir astın emir aldığı üst ilişkisindeki açıklığı anlatır. Denetim alanı bir yöneticinin doğrudan yönettiği astları ilgilendirir. Yetki devrinde belirli karar hakkı aşağıya aktarılır; yetki ile sorumluluk dengeli tutulmalıdır.",
      },
      {
        title: "Denge, basitlik ve esneklik",
        text: "Bölüm büyüklüğü, standartlaşma-esneklik ve merkezileşme-yerinden yönetim arasında denge aranır. Basitlik ilişkilerin açık ve anlaşılır olmasıdır. Esneklik değişen çevreye uyum sağlayabilmektir. İstisnalarla yönetimde olağan işlerden sapmalar üst kademenin dikkatine taşınır. Açıklık ilkesi görev ve ilişkilerin bilinmesini destekler.",
      },
    ],
    example:
      "Bir çalışana sonuçtan sorumluluk verip gerekli karar hakkını vermemek yetki-sorumluluk denkliğini bozar.",
    pitfall:
      "Basit örgüt “hiç kuralı olmayan örgüt” değildir. Esneklik de görev belirsizliği demek değildir.",
    compare: {
      left: "Amaç birliği",
      right: "Emir-komuta birliği",
      rows: [
        [
          "Odak",
          "Hedeflerin aynı yöne bakması",
          "Emir ilişkisinin açık olması",
        ],
        ["Soru", "Neye ulaşacağız?", "Kimden talimat alacağım?"],
      ],
    },
    terms: [
      {
        term: "Örgütleme",
        definition:
          "İşleri, insanları ve yetki ilişkilerini amaçlara uygun yapılandırma süreci.",
      },
      {
        term: "Denetim alanı",
        definition: "Bir yöneticinin doğrudan yönettiği astların kapsamı.",
      },
      {
        term: "Yetki devri",
        definition:
          "Belirli görevleri yerine getirmek için karar hakkının astlara aktarılması.",
      },
      {
        term: "İstisnalarla yönetim",
        definition:
          "Yönetim dikkatinin olağan akıştan önemli sapmalara yöneltilmesi.",
      },
    ],
    written: {
      prompt: "Yetki ve sorumluluk neden dengeli olmalıdır?",
      answer:
        "Kişinin sorumlu olduğu işi yapabilecek karar ve kaynak kullanma hakkı bulunmalıdır. Yetkisiz sorumluluk hedefe ulaşmayı zorlaştırır; sorumluluksuz yetki de hesap verebilirliği zayıflatır.",
      criteria: [
        "Karar hakkını belirttim",
        "Sonuç sorumluluğuyla ilişkilendirdim",
      ],
    },
  },
  {
    id: "y-bolum",
    course: "yonetim",
    title: "Bölümlere ayırma",
    subtitle: "Fonksiyon, ürün, müşteri, bölge ve süreç",
    minutes: 8,
    sourceIds: ["y"],
    locator: "Fotoğraf 005, 007, 009–020, 022 ve 027",
    sections: [
      {
        title: "Neden bölüm kurulur?",
        text: "Benzer veya birbirini tamamlayan işler gruplanır. Uzmanlaşma, koordinasyon, kontrol ve giderleri azaltma amaçlanır. Bölüm oluşturmak tek başına başarı değildir; bölüm sayısı arttıkça iletişim ve yönetim maliyetleri de artabilir.",
      },
      {
        title: "Hangi ölçüt kullanılıyor?",
        text: "Fonksiyona göre üretim, pazarlama ve finans gibi faaliyetler; ürüne göre mamul grupları; bölgeye göre coğrafi alanlar; müşteriye göre farklı alıcı grupları temel alınır. Süreç veya makineye göre bölümleme üretimin aşamalarını ya da kullanılan donanımı izler.",
      },
      {
        title: "Sayı ve zaman",
        text: "Sayı temelinde insan veya işgücü gruplarının büyüklüğü, zaman temelinde vardiya gibi çalışma dönemleri belirleyicidir. Tek bir işletme farklı kademelerde birden fazla bölümleme ölçütünü birlikte kullanabilir.",
      },
    ],
    example:
      "Bireysel ve ticari bankacılık müşteri temelini; gündüz ve gece vardiyası zaman temelini; kesim ve boyama birimleri süreç temelini gösterir.",
    pitfall:
      "Bölüm adına değil ayırma gerekçesine bak. Aynı şemada üstte fonksiyon, altta ürün grupları bulunabilir.",
    terms: [
      {
        term: "Fonksiyonel bölümleme",
        definition:
          "İşleri üretim, pazarlama, finans gibi işlevlere göre gruplama.",
      },
      {
        term: "Müşteriye göre bölümleme",
        definition:
          "Farklı müşteri gruplarının ihtiyaçlarına göre birimler oluşturma.",
      },
      {
        term: "Süreç temelli bölümleme",
        definition:
          "İşleri üretim aşamalarına veya kullanılan makinelere göre gruplama.",
      },
      {
        term: "Zamana göre bölümleme",
        definition: "İşleri vardiya gibi zaman dönemlerine göre ayırma.",
      },
    ],
    written: {
      prompt: "Ürün ve müşteri temelli bölümlemeyi örnekle ayır.",
      answer:
        "Ürün temeli üretilen mal gruplarına dayanır; bebek ve yetişkin giyim birimleri örnektir. Müşteri temeli hizmet verilen alıcı grubuna dayanır; bireysel ve kurumsal bankacılık örnektir.",
      criteria: ["Ürün türünü kullandım", "Müşteri grubunu ayırdım"],
    },
  },
  {
    id: "y-yonelt",
    course: "yonetim",
    title: "Yöneltme ve liderlik",
    subtitle: "Planı insanlarla birlikte harekete geçirmek",
    minutes: 5,
    sourceIds: ["y", "lead"],
    locator: "Fotoğraf 024–025, 034 ve 040; liderlik için OpenStax 13.1",
    sections: [
      {
        title: "Yöneltme işlevi",
        text: "Yöneltme insanları örgütsel amaçlara ulaşacak biçimde harekete geçirme, motive etme ve çabaları yönlendirmedir. Talimat verme yanında eğitim, iletişim ve liderlik de bu işlevin parçalarıdır. Planın varlığı çalışanların kendiliğinden uyum içinde davranacağını garanti etmez.",
      },
      {
        title: "Liderlik ve emir",
        text: "Liderlik ortak hedef doğrultusunda kişiler arası etkileme sürecidir. Resmi makam bu süreci destekleyebilir ama liderlik yalnızca unvana dayanmaz. Emir, üstün astına yapması veya yapmaması gerekeni bildiren talimattır; anlaşılır ve uygulanabilir olması önemlidir.",
      },
    ],
    example:
      "Ekip liderinin işin amacını açıklaması ve çalışanların engellerini gidermesi yöneltmedir; yalnızca görev kutularını çizmek örgütleme tarafındadır.",
    pitfall:
      "Yöneltmeyi yalnızca emir vermeye indirgeme. Resmi yönetici olmayan bir kişi de etkisiyle liderlik gösterebilir.",
    terms: [
      {
        term: "Yöneltme",
        definition:
          "İnsanları örgütsel amaçlar doğrultusunda harekete geçirme ve yönlendirme.",
      },
      {
        term: "Liderlik",
        definition:
          "Ortak hedeflere ulaşmak için kişiler arasında gerçekleşen etkileme süreci.",
      },
      {
        term: "Emir",
        definition:
          "Üstün astına yapması veya yapmaması gerekeni bildiren talimat.",
      },
    ],
    written: {
      prompt: "Yönetici ile lider kavramları neden tamamen aynı değildir?",
      answer:
        "Yöneticilik örgütsel görev ve resmi sorumlulukla ilgilidir. Liderlik etkileme sürecidir; resmi yetki olmadan da ortaya çıkabilir. Bir kişi iki özelliği birlikte taşıyabilir.",
      criteria: ["Resmi konumu belirttim", "Etkileme sürecini ayırdım"],
    },
  },
  {
    id: "y-guc",
    course: "yonetim",
    title: "Güç ve güç kaynakları",
    subtitle: "Yasal, ödül, zorlama, uzmanlık ve karizma",
    minutes: 6,
    sourceIds: ["y"],
    locator: "Fotoğraf 026, 028–029",
    sections: [
      {
        title: "Güç ne demektir?",
        text: "Güç başkalarının davranışını istenen yönde etkileyebilme yeteneğidir. Güç alanı etkilenen kişileri, güç konusu hangi davranış veya konuda etki kurulduğunu, güç kaynağı ise etkinin dayanağını anlatır.",
      },
      {
        title: "Beş kaynak",
        text: "Yasal güç makam ve resmi konumdan; ödüllendirme gücü değerli sonuçlar sağlayabilmeden; zorlayıcı güç yaptırım veya ceza uygulayabilmeden doğar. Uzmanlık gücü bilgi ve beceriye, benzeşim veya karizmatik güç kişinin örnek alınmasına ve kişisel etkisine dayanır. Bir kişi birden fazla kaynağı kullanabilir.",
      },
    ],
    example:
      "Resmi amir olmayan deneyimli bir yazılımcının teknik kararları etkilemesi uzmanlık gücüne örnektir. Prim verme imkânı ise ödüllendirme gücüdür.",
    pitfall:
      "Gücü sadece makam yetkisi sayma. Uzmanlık gücü hiyerarşinin dışından da gelebilir.",
    terms: [
      {
        term: "Güç alanı",
        definition: "Güç sahibinin etkileyebildiği kişiler.",
      },
      {
        term: "Güç konusu",
        definition:
          "Güç sahibinin başkalarını etkileyebildiği konu veya davranışlar.",
      },
      {
        term: "Uzmanlık gücü",
        definition: "Bilgi, deneyim ve beceriye dayalı etkileme kapasitesi.",
      },
      {
        term: "Ödüllendirme gücü",
        definition:
          "Başkalarına değer verdikleri sonuçları sağlayabilmeye dayalı güç.",
      },
    ],
    written: {
      prompt: "Uzmanlık gücü ile yasal gücü örnekle karşılaştır.",
      answer:
        "Yasal güç örgütteki makamdan kaynaklanır; bölüm müdürünün görev dağıtması örnektir. Uzmanlık gücü bilgiye dayanır; teknik uzmanın görüşünün ekip tarafından izlenmesi örnektir.",
      criteria: ["Makamı bilgiyle karıştırmadım", "İki uygun örnek verdim"],
    },
  },
  {
    id: "y-yetki",
    course: "yonetim",
    title: "Otorite ve yetki türleri",
    subtitle: "Weber, Barnard; emir-komuta, kurmay, fonksiyonel",
    minutes: 8,
    sourceIds: ["y", "fayol"],
    locator:
      "Fotoğraf 030–033, 035–039 ve 041; rasyonel-yasal açıklama OpenStax desteği",
    sections: [
      {
        title: "Otoritenin dayanağı",
        text: "Otorite meşru kabul edilen güçtür. Weber’in ayrımında geleneksel otorite geleneklere, karizmatik otorite kişinin olağanüstü görülen niteliklerine, rasyonel-yasal otorite kurallara ve makama dayanır. Barnard’ın kabul yaklaşımı otoritenin işlemesinde astın talimatı kabul etmesine dikkat çeker.",
      },
      {
        title: "Üç örgütsel yetki",
        text: "Emir-komuta yetkisi karar verme ve uygulamayı yönlendirme hakkıdır. Kurmay yetki araştırma, danışma ve öneriyle katkı sağlar; salt kurmay rolü emir-komuta kararı vermez. Fonksiyonel yetki ise uzmanlık alanıyla sınırlı olmak üzere başka birimlerdeki belirli işlerin nasıl yapılacağını belirleme hakkıdır.",
      },
    ],
    example:
      "Danışmanın seçenekleri inceleyip öneri sunması kurmay roldür. Kalite biriminin tüm üretim birimlerine belirli test standardını uygulatması fonksiyonel yetki örneği olabilir.",
    pitfall:
      "Fonksiyonel yetkiyi sadece tavsiye sanma; kendi alanında bağlayıcı yönlendirme içerir. Bütün işletmeye sınırsız emir hakkı da değildir.",
    compare: {
      left: "Kurmay yetki",
      right: "Fonksiyonel yetki",
      rows: [
        [
          "Temel iş",
          "Öneri ve danışmanlık",
          "Uzmanlık alanında bağlayıcı yönlendirme",
        ],
        ["Sınır", "Karar verene destek", "Belirli iş veya uzmanlık alanı"],
      ],
    },
    terms: [
      {
        term: "Rasyonel-yasal otorite",
        definition:
          "Meşruiyetini kişiden çok kurallardan ve makamdan alan otorite.",
      },
      {
        term: "Kurmay yetki",
        definition:
          "Emir-komuta kararına araştırma, fikir ve öneriyle destek veren yetki.",
      },
      {
        term: "Fonksiyonel yetki",
        definition:
          "Uzmanlık alanıyla sınırlı olarak diğer birimlerdeki ilgili işleri yönlendirme hakkı.",
      },
      {
        term: "Geleneksel otorite",
        definition:
          "Meşruiyetini yerleşmiş gelenek ve göreneklerden alan otorite.",
      },
    ],
    written: {
      prompt: "Kurmay ve fonksiyonel yetki arasındaki kritik fark nedir?",
      answer:
        "Kurmay rolü öneri ve danışmanlık sunar. Fonksiyonel yetki ise belirli uzmanlık alanında diğer birimlerin uygulamasını bağlayıcı biçimde yönlendirebilir.",
      criteria: [
        "Öneri ile talimatı ayırdım",
        "Fonksiyonel yetkinin sınırını belirttim",
      ],
    },
  },
  {
    id: "y-kontrol",
    course: "yonetim",
    title: "Koordinasyon ve kontrol",
    subtitle: "Uyum sağla, sonucu ölç, sapmayı düzelt",
    minutes: 5,
    supplemental: true,
    sourceIds: ["y", "control", "structure"],
    locator: "İzlence 001, hafta 5; ek kaynakla tamamlandı",
    sections: [
      {
        title: "Koordinasyon",
        text: "Koordinasyon farklı kişi ve birimlerin çabalarını ortak amaç doğrultusunda uyumlaştırmadır. İşler bölündükçe birimler arasında zamanlama, bilgi ve kaynak bağımlılıkları ortaya çıkar. Ortak takvim, açık sorumluluk ve birimler arası iletişim bu uyumu destekler.",
      },
      {
        title: "Kontrol döngüsü",
        text: "Önce beklenen standart belirlenir; gerçekleşen sonuç ölçülür; standartla karşılaştırılır ve gerekli düzeltici eylem alınır. Kontrol yalnızca hata arama veya ceza değildir. Planların işleyip işlemediğini göstererek yeni kararlara bilgi sağlar.",
      },
    ],
    example:
      "Satış ekibinin verdiği teslim tarihi üretim kapasitesiyle uyuşmuyorsa koordinasyon sorunu vardır. Gerçekleşen teslim sürelerini hedefle karşılaştırmak kontrol faaliyetidir.",
    pitfall:
      "Ölçüm yapmak tek başına kontrol döngüsünü bitirmez. Karşılaştırma ve uygun düzeltme de gerekir.",
    terms: [
      {
        term: "Koordinasyon",
        definition:
          "Birim ve kişilerin çabalarını ortak amaç için uyumlaştırma.",
      },
      {
        term: "Standart",
        definition: "Gerçekleşen sonucun karşılaştırılacağı beklenen ölçüt.",
      },
      {
        term: "Düzeltici eylem",
        definition:
          "İstenmeyen sapmayı gidermek veya tekrarlanmasını azaltmak için alınan önlem.",
      },
    ],
    written: {
      prompt: "Kontrol sürecini sırasıyla yaz.",
      answer:
        "Standart belirleme, gerçekleşeni ölçme, standartla karşılaştırma ve gerekli düzeltici eylem. Sonuçlar yeni planlara geri bildirim sağlar.",
      criteria: [
        "Standartla başladım",
        "Ölçüm ve karşılaştırmayı ayırdım",
        "Düzeltmeyi ekledim",
      ],
    },
  },
  {
    id: "y-klasik",
    course: "yonetim",
    title: "Klasik yönetim teorileri",
    subtitle: "Taylor, Fayol ve Weber’i ayır",
    minutes: 7,
    supplemental: true,
    sourceIds: ["y", "taylor", "fayol"],
    locator: "İzlence 001, hafta 6; OpenStax 3.4–3.5",
    sections: [
      {
        title: "Taylor: işin yapılma biçimi",
        text: "Bilimsel yönetim iş yöntemlerini gözlem ve incelemeyle geliştirmeye odaklanır. İşin standartlaştırılması, çalışan seçimi ve eğitimi, yönetim-çalışan iş birliği temel unsurlardır. Tek odak kişinin daha hızlı çalışması değildir; yönetimin de yöntem geliştirme sorumluluğu vardır.",
      },
      {
        title: "Fayol: yönetimin bütünü",
        text: "Yönetim süreci yaklaşımı örgütün genel yönetimine ve yönetsel ilkelere bakar. İşbölümü, emir-komuta birliği ve yetki-sorumluluk ilişkisi bu çerçevededir. Taylor’ın iş düzeyindeki bakışıyla Fayol’un örgütün bütününe bakışı farklıdır.",
      },
      {
        title: "Weber: kurallı yapı",
        text: "Bürokratik yönetimde görevlerin açıklığı, hiyerarşi, yetkinliğe göre görevlendirme ve kişiden bağımsız kurallar öne çıkar. Buradaki bürokrasi, gündelik dildeki gereksiz kırtasiye anlamıyla eşitlenmemelidir.",
      },
    ],
    example:
      "İşin en uygun yöntemini ölçmek Taylor; yönetsel ilkeler kurmak Fayol; makam ve kuralları kişiden bağımsız tanımlamak Weber ile eşleşir.",
    pitfall:
      "Üç düşünürü aynı teorinin eşanlamlı isimleri olarak ezberleme. Odak birimleri farklıdır.",
    terms: [
      {
        term: "Bilimsel yönetim",
        definition:
          "İş yöntemlerini sistematik inceleme, standartlaştırma ve eğitimle geliştiren yaklaşım.",
      },
      {
        term: "Yönetim süreci yaklaşımı",
        definition:
          "Örgütün genel yönetim işlevleri ve ilkelerine odaklanan yaklaşım.",
      },
      {
        term: "Bürokratik yönetim",
        definition:
          "Yetkiyi görev, hiyerarşi ve kişiden bağımsız kurallarla düzenleyen yaklaşım.",
      },
    ],
    written: {
      prompt: "Taylor, Fayol ve Weber’in odağını birer cümleyle belirt.",
      answer:
        "Taylor işin bilimsel yöntemlerle yapılmasına; Fayol örgütün yönetim süreci ve ilkelerine; Weber rasyonel-yasal yetkiye dayalı kurallı örgüt yapısına odaklanır.",
      criteria: [
        "Taylor: iş yöntemi",
        "Fayol: genel yönetim",
        "Weber: kurallı yapı",
      ],
    },
  },
  {
    id: "y-neoklasik",
    course: "yonetim",
    title: "Neo-klasik yönetim",
    subtitle: "İnsan ilişkileri, Hawthorne ve X–Y varsayımları",
    minutes: 6,
    supplemental: true,
    sourceIds: ["y", "mayo", "xy"],
    locator:
      "İzlence 001, hafta 7; OpenStax 3.6 ve Introduction to Business 9.4",
    sections: [
      {
        title: "İnsan ilişkileri neyi ekledi?",
        text: "İnsan ilişkileri yaklaşımı çalışanı yalnızca ekonomik teşviklere tepki veren bir unsur olarak görmenin yetersizliğine dikkat çeker. Grup normları, sosyal ilişkiler ve çalışanların tutumları performansı etkileyebilir. Biçimsel yapının yanında kendiliğinden gelişen informel ilişkiler de önem kazanır.",
      },
      {
        title: "Hawthorne’u dikkatle yorumla",
        text: "Hawthorne araştırmaları sosyal ortam ve grup etkilerini tartışmaya açmıştır. Sonuçları “çalışana ilgi gösterirsen verim her koşulda kesin artar” gibi tek nedene indirgememek gerekir.",
      },
      {
        title: "McGregor: X ve Y",
        text: "X yaklaşımı insanların çalışmaktan kaçınacağı ve yakın denetime ihtiyaç duyacağı varsayımına dayanır. Y yaklaşımı uygun koşullarda insanların sorumluluk alabileceğini ve kendini yönetebileceğini kabul eder. Bunlar çalışanların değişmez iki türü değil, yöneticilerin insan doğasına ilişkin varsayımlarıdır.",
      },
    ],
    example:
      "Bir ekip arkadaşlarının kabulüne önem verdiği için üretim hızını grubun normuna göre ayarlayabilir. Bu durum ücret dışındaki sosyal etkileri gösterir.",
    pitfall:
      "Y yaklaşımını “hiç yönetim veya denetim yoktur” diye yorumlama. Amaçlar, sorumluluk ve geri bildirim sürer.",
    compare: {
      left: "X varsayımı",
      right: "Y varsayımı",
      rows: [
        [
          "Çalışmaya bakış",
          "Kaçınma eğilimi varsayar",
          "Uygun koşulda doğal faaliyet sayar",
        ],
        [
          "Yönetim eğilimi",
          "Yakın dış denetim",
          "Katılım ve öz yönetime alan açma",
        ],
      ],
    },
    terms: [
      {
        term: "İnformel örgüt",
        definition:
          "Resmi görev çizelgesi dışında sosyal ilişkilerden doğan yapı.",
      },
      {
        term: "İnsan ilişkileri yaklaşımı",
        definition:
          "İş yaşamında sosyal ilişkiler ve tutumların etkisini vurgulayan yaklaşım.",
      },
      {
        term: "Y varsayımı",
        definition:
          "Uygun koşullarda bireylerin sorumluluk ve öz yönetim gösterebileceği kabulü.",
      },
    ],
    written: {
      prompt: "Neo-klasik yaklaşım klasik yönetime hangi boyutu ekler?",
      answer:
        "Sosyal ilişkiler, grup normları, çalışan tutumları ve informel örgüt gibi insan boyutlarını öne çıkarır. Sadece biçimsel yapı ve maddi teşviklerle açıklama yapmanın sınırlarını gösterir.",
      criteria: [
        "Sosyal ilişkileri belirttim",
        "Grup veya informel yapıyı ekledim",
      ],
    },
  },
];
