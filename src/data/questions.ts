import type { Question } from "@/lib/types";
const bank: Question[] = [];
function add(
  lessonId: string,
  items: [string, string, string[], string][],
  origin: Question["origin"] = "özgün",
) {
  const base = bank.filter(
    (q) => q.lessonId === lessonId && q.origin === origin,
  ).length;
  items.forEach(([prompt, correct, wrong, explanation], i) => {
    const options = [correct, ...wrong];
    const shift = bank.length % options.length;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    bank.push({
      id: `${lessonId}-${origin === "özgün" ? "q" : "v"}${base + i + 1}`,
      lessonId,
      prompt,
      options: rotated,
      answer: rotated.indexOf(correct),
      explanation,
      origin,
      difficulty: i % 3 === 0 ? "Temel" : i % 3 === 1 ? "Yorum" : "Ayırt etme",
    });
  });
}
add("e-temel", [
  [
    "Ekonomik seçim yapmayı zorunlu kılan temel durum nedir?",
    "Kaynakların istekler karşısında kıt olması",
    [
      "Her ürünün bedava olması",
      "Bütün ihtiyaçların aynı olması",
      "Paranın yalnızca devletçe kullanılması",
    ],
    "Kıt kaynakların alternatif kullanım yerleri vardır; hepsini aynı anda gerçekleştirmek mümkün değildir.",
  ],
  [
    "Bir firmanın ürün fiyatını belirlemesi hangi alanın doğrudan konusudur?",
    "Mikro ekonomi",
    ["Makro ekonomi", "Yalnızca dış politika", "Yalnızca demografi"],
    "Firma ve belirli piyasa kararları mikro düzeyde incelenir.",
  ],
  [
    "Hangisi makroekonomik bir sorudur?",
    "Ülke genelindeki işsizlik neden yükseldi?",
    [
      "Bir kafe hangi kahveyi satmalı?",
      "Bir firma ambalajını değiştirmeli mi?",
      "Bir tüketici hangi telefonu almalı?",
    ],
    "Toplam işsizlik ekonominin bütününe ilişkindir.",
  ],
  [
    "Üretim artarken çevrenin korunmasına da dikkat edilmesi hangi amaçla ilişkilidir?",
    "Çevresel sürdürülebilirlik",
    ["Tek satıcılık", "Sadece fiyatlama", "Sadece kur sabitleme"],
    "Ekonomik amaçlar üretim artışının yanında çevresel sonuçları da kapsar.",
  ],
]);
add("e-arz", [
  [
    "Diğer koşullar sabitken malın kendi fiyatı yükselirse genellikle ne olur?",
    "Talep edilen miktar azalır",
    [
      "Talep eğrisi mutlaka sağa kayar",
      "Arz edilen miktar mutlaka azalır",
      "Tüketici geliri otomatik artar",
    ],
    "Kendi fiyatındaki değişim mevcut talep eğrisi üzerinde hareket doğurur.",
  ],
  [
    "Üretim teknolojisi gelişip maliyetler düşerse arz açısından beklenen etki nedir?",
    "Arz eğrisinin sağa kayması",
    [
      "Talep eğrisinde sola hareket",
      "Arzın tamamen yok olması",
      "Talebin zorunlu olarak sıfırlanması",
    ],
    "Maliyet düşüşü aynı fiyatlarda daha fazla üretimi mümkün kılar; arz artar.",
  ],
  [
    "Basit piyasa modelinde denge üstündeki bir fiyatın ilk sonucu nedir?",
    "Arz fazlası",
    ["Talep fazlası", "Kesin tam istihdam", "Miktarların zorunlu eşitliği"],
    "Bu fiyatta satılmak istenen miktar, alınmak istenenden fazla olur.",
  ],
  [
    "Kahve moda olduğu için her fiyat düzeyinde daha çok isteniyor. Bu nedir?",
    "Talep artışı ve eğrinin sağa kayması",
    [
      "Kendi fiyatına bağlı eğri üzerinde hareket",
      "Arz fazlasının tanımı",
      "Fiyatın kesinlikle değişmeyeceğinin kanıtı",
    ],
    "Tercih değişimi fiyat dışı bir etkendir ve talep eğrisini kaydırır.",
  ],
]);
add("e-sistem", [
  [
    "Görünmez el ve serbest piyasa yaklaşımı ders notunda kiminle eşleştirilir?",
    "Adam Smith",
    ["John Maynard Keynes", "Max Weber", "Elton Mayo"],
    "Smith dersin karşılaştırmasında serbest piyasa mekanizmasıyla öne çıkar.",
  ],
  [
    "Toplam talep yetersizliğinde kamu harcamalarıyla destek düşüncesi hangi yaklaşıma yakındır?",
    "Keynesyen yaklaşım",
    [
      "Saf merkezi planlamanın tek tanımı",
      "Bilimsel yönetim",
      "Monopson teorisinin tanımı",
    ],
    "Keynesyen yaklaşım talep yetersizliği ve kamunun dengeleyici rolüne vurgu yapar.",
  ],
  [
    "Karma ekonomi için en uygun ifade hangisidir?",
    "Kamu ve özel kesim birlikte rol alır",
    [
      "Tüm üretim mutlaka devletindir",
      "Devlet hiçbir düzenleme yapamaz",
      "Kamu ve özelin payı daima eşittir",
    ],
    "Karma ekonomi kesin bir yarı yarıya oran şartı içermez.",
  ],
  [
    "Merkezi planlı modelde kaynak tahsisinde hangi unsur öne çıkar?",
    "Merkezi otoritenin plan kararları",
    [
      "Sadece bireysel fiyat pazarlıkları",
      "Hiç üretim kararı alınmaması",
      "Her firmanın tek başına ülke bütçesini belirlemesi",
    ],
    "Merkezi planlama üretim ve tahsis kararlarında merkezi yönlendirmeyi esas alır.",
  ],
]);
add("e-fiyat", [
  [
    "Genel fiyat düzeyinin sürekli gerilemesi nedir?",
    "Deflasyon",
    ["Dezenflasyon", "Devalüasyon", "Maliyet enflasyonu"],
    "Deflasyonda fiyat düzeyi düşer; dezenflasyonda fiyat artış hızı düşer.",
  ],
  [
    "Enflasyon pozitif kalırken düşüyorsa hangisi doğrudur?",
    "Fiyatlar daha yavaş artıyor olabilir",
    [
      "Fiyatlar kesin düşmüştür",
      "Enflasyon tanım gereği sıfırdır",
      "Bu durum yalnızca revalüasyondur",
    ],
    "Pozitif enflasyon fiyatların arttığını, düşen oran ise artışın yavaşladığını gösterir.",
  ],
  [
    "Enerji gibi üretim girdilerinin pahalanmasının yol açtığı fiyat baskısı nedir?",
    "Maliyet enflasyonu",
    ["Talep edilen miktar", "Deflasyonun zorunlu tanımı", "Tam rekabet"],
    "Başlangıç noktası tüketici talebi değil üretim maliyetidir.",
  ],
  [
    "Enflasyon ile ekonomik durgunluğun birlikte yaşanması nedir?",
    "Stagflasyon",
    ["Revalüasyon", "Anüite", "Arz fazlası"],
    "Stagflasyon enflasyon ve durgunluğun bir aradalığıdır.",
  ],
]);
add("e-istihdam", [
  [
    "Çalışmayan bir kişinin işsiz sayılması için hangi bilgi özellikle önemlidir?",
    "İş araması ve çalışmaya hazır olması",
    [
      "Yalnızca öğrenci olması",
      "Yalnızca evde bulunması",
      "Mutlaka emekli olması",
    ],
    "Çalışmamak tek başına yeterli değildir. İşgücüne katılma ölçütleri değerlendirilir.",
  ],
  [
    "GSYH hangi ölçüm sınırına odaklanır?",
    "Ülkenin ekonomik sınırları içindeki üretim",
    [
      "Yalnızca yurt dışındaki vatandaşların geliri",
      "Sadece kamu bütçesi",
      "Yalnızca şirketlerin banka bakiyesi",
    ],
    "GSYH ekonomik sınırlar içindeki nihai mal ve hizmet üretimine ilişkindir.",
  ],
  [
    "Gini katsayısının sıfıra yaklaşması ne anlatır?",
    "Daha eşit gelir dağılımı",
    [
      "Daha yüksek mutlak eşitsizlik",
      "Mutlaka daha yüksek üretim",
      "Kesin sıfır enflasyon",
    ],
    "Gini dağılımı ölçer; üretimin düzeyini veya enflasyonu tek başına söylemez.",
  ],
  [
    "Yalnızca fiyat artışları nedeniyle cari değerle üretim tutarı yükseldiyse ne söylenebilir?",
    "Reel üretimin arttığı tek başına kanıtlanmaz",
    [
      "Fiziksel üretim kesin artmıştır",
      "Herkesin geliri eşit olmuştur",
      "İşsizlik mutlaka bitmiştir",
    ],
    "Nominal değerin artışında fiyat etkisi bulunabilir. Reel büyüme üretim hacmiyle ilgilidir.",
  ],
]);
add("e-dis", [
  [
    "Cari denge ile dış ticaret dengesi arasındaki temel fark nedir?",
    "Cari denge hizmet ve gelir kalemlerini de kapsar",
    [
      "Cari denge yalnızca mal ihracatıdır",
      "İkisi her zaman aynı değerdir",
      "Dış ticaret dengesi tüm kamu vergileridir",
    ],
    "Mal ticareti cari hesabın yalnızca bir bölümüdür.",
  ],
  [
    "Turizm geliri doğrudan hangi kategoriye örnektir?",
    "Hizmet ihracatı geliri",
    [
      "Mal ithalatı",
      "Kamu borcu faizinin tek tanımı",
      "Yalnızca gümrük vergisi",
    ],
    "Turizm hizmetler kapsamındadır ve cari işlemler hesabına katkı verir.",
  ],
  [
    "Dalgalı kurda piyasa hareketiyle ulusal para değer yitirirse en uygun genel ifade nedir?",
    "Ulusal paranın değer kaybı",
    [
      "Mutlaka resmi devalüasyon kararı",
      "Revalüasyon",
      "Kurun tamamen sabit kalması",
    ],
    "Devalüasyon resmi değer değişimi bağlamında kullanılır; her piyasa kaybı resmi karar değildir.",
  ],
  [
    "Sabit kurda resmi otoritenin ulusal paranın dış değerini yükseltmesi nedir?",
    "Revalüasyon",
    ["Dezenflasyon", "Monopson", "Duyarlılık analizi"],
    "Revalüasyon resmi değer yükseltmedir.",
  ],
]);
add("e-politika", [
  [
    "Kamu harcamaları ve vergi düzenlemeleri hangi politika grubundadır?",
    "Maliye politikası",
    ["Para politikası", "Yalnızca kur politikası", "Kurmay politika"],
    "Kamu gelir ve giderlerini kullanan araçlar maliye politikasıdır.",
  ],
  [
    "Merkez bankasının açık piyasa işlemleriyle likiditeyi etkilemesi nedir?",
    "Para politikası",
    ["Ürün temelli bölümleme", "Yalnızca maliye politikası", "İşgücü tanımı"],
    "Açık piyasa işlemleri para politikasının araçları arasındadır.",
  ],
  [
    "Ders notunun sınıflandırmasında ücret ve fiyat dondurma hangi uygulamaya örnektir?",
    "Heterodoks gelirler politikası",
    [
      "Salt gümrük tarifesi",
      "Yalnızca bilimsel yönetim",
      "Ürün farklılaştırması",
    ],
    "Notta gelirler politikası heterodoks uygulamalar arasında yer alır.",
  ],
  [
    "İthalat kotası ile gümrük tarifesi arasındaki temel ayrım nedir?",
    "Kota miktarı, tarife vergi yoluyla fiyatı etkiler",
    [
      "İkisi de sadece işçi sayısını sınırlar",
      "Kota yalnızca danışmanlık verir",
      "Tarife miktar kavramıyla aynı şeydir",
    ],
    "Miktar kısıtı ve vergi aracı farklı mekanizmalardır.",
  ],
]);
add("e-piyasa", [
  [
    "Tek satıcı ve çok alıcı bulunan piyasa hangisidir?",
    "Monopol",
    ["Monopson", "Duopol", "Tam rekabet"],
    "Monopolde tek olan taraf satıcıdır.",
  ],
  [
    "Çok satıcı ve tek alıcı varsa hangi piyasa türüdür?",
    "Monopson",
    ["Monopol", "Monopolcü rekabet", "Oligopol"],
    "Monopson alıcı yoğunlaşmasını, monopol satıcı yoğunlaşmasını anlatır.",
  ],
  [
    "Çok sayıda firma ve ürün farklılaştırması hangi yapıyı gösterir?",
    "Monopolcü rekabet",
    ["Homojen ürünlü tam rekabet", "İki yanlı tekel", "Tek alıcılı piyasa"],
    "Ürün farklılaştırması monopolcü rekabetin ayırt edici özelliğidir.",
  ],
  [
    "İki satıcının bulunduğu piyasa nedir?",
    "Duopol",
    ["Monopson", "İki yanlı tekel", "Monopol"],
    "Duopol iki satıcıdır; iki yanlı tekel tek alıcı ve tek satıcıdır.",
  ],
]);
add("e-yatirim", [
  [
    "Teknik açıdan yapılabilir iki makineyi ekonomik yönden karşılaştırmak hangi alanın tipik işidir?",
    "Mühendislik ekonomisi",
    ["Yalnızca görev yetkisi", "Sadece reklam tasarımı", "Sadece nüfus sayımı"],
    "Mühendislik ekonomisi teknik alternatiflerin ekonomik sonuçlarını karşılaştırır.",
  ],
  [
    "Ekonomik ömür sonunda beklenen satış değeri nedir?",
    "Hurda değeri",
    [
      "Yalnızca ilk yatırım tutarı",
      "Her yılın işletme gideri",
      "Sadece vergi oranı",
    ],
    "Hurda değeri dönem sonu tahmini değerdir.",
  ],
  [
    "Karar verme sürecinde ilk temel adım nedir?",
    "Problemi tanımlamak",
    [
      "Alternatifleri incelemeden seçmek",
      "Her zaman en pahalıyı almak",
      "Önce sonuç açıklamak",
    ],
    "Problem ve amaç tanımlanmadan uygun alternatif ve ölçüt seçimi zorlaşır.",
  ],
  [
    "Makine alımı ile hisse senedi alımını ayıran en uygun ifade nedir?",
    "Makine reel, hisse senedi mali yatırım örneğidir",
    [
      "İkisi de yalnızca aynı fiziksel yatırımdır",
      "Hisse senedi doğrudan makinedir",
      "Reel yatırım üretimle ilgisizdir",
    ],
    "Ders notunda reel yatırım üretim gücüne katkı sağlayan fiziksel yatırımdır.",
  ],
]);
add("e-risk", [
  [
    "Dersin ayrımında riskin belirsizlikten farkı nedir?",
    "Olasılıkların tanımlanabilir olması",
    [
      "Sonucun kesin bilinmesi",
      "Hiç kayıp ihtimali olmaması",
      "Her zaman aynı kârın elde edilmesi",
    ],
    "Risk kesinlik değildir; sonuçlara olasılık atanabilmesiyle ayrılır.",
  ],
  [
    "Duyarlılık analizi hangi soruya yanıt arar?",
    "Bir varsayım değişirse sonuç nasıl değişir?",
    [
      "Gelecek kesin olarak ne olacak?",
      "Her risk nasıl tamamen yok edilir?",
      "Hangi karar hiç analiz istemez?",
    ],
    "Duyarlılık, girdilerdeki değişimin sonuç üzerindeki etkisini araştırır.",
  ],
  [
    "Çıktı ile girdi ilişkisini değerlendiren kavram hangisidir?",
    "Verimlilik",
    ["Yalnızca kârlılık", "Monopson", "Rasyonel-yasal otorite"],
    "Verimlilik üretim ve kaynak kullanımı ilişkisidir; kârlılık kâr-sermaye ilişkisine bakar.",
  ],
  [
    "Risk artınca daha yüksek beklenen getiri talep edilmesi neyi garanti eder?",
    "Gerçekleşen kazancı garanti etmez",
    [
      "Her yatırımın kârla bitmesini",
      "Kayıp olasılığının sıfır olmasını",
      "Belirsizliğin tamamen bitmesini",
    ],
    "Beklenti ve gerçekleşme farklıdır. Risk primi kesin kâr sözü değildir.",
  ],
]);
add("e-zaman", [
  [
    "Farklı zamanlardaki iki tutarı karşılaştırırken neden ortak tarih kullanılır?",
    "Paranın zaman değeri nedeniyle",
    [
      "Bütün tarihler aynı olduğu için",
      "Faiz hiçbir zaman etkili olmadığı için",
      "Nakit akışı zamandan bağımsız olduğu için",
    ],
    "Bugünkü ve gelecekteki para farklı ekonomik değer taşıyabilir.",
  ],
  [
    "Ekonomik eşdeğerlik için hangi ifade doğrudur?",
    "Seçilen faiz ve tarihe bağlıdır",
    [
      "Yalnızca nominal toplamların eşitliğidir",
      "Her faiz oranında değişmez",
      "Zamanlama hiçbir zaman önemli değildir",
    ],
    "Eşdeğerlik nakit akışının zamanını ve değerleme oranını birlikte dikkate alır.",
  ],
  [
    "Eşit zaman aralıklarında eşit tutarlı ödemeler dizisi nedir?",
    "Anüite",
    ["Her zaman geometrik artımlı seri", "Düzensiz seri", "Tek ödeme"],
    "Anüite hem tutar hem aralık eşitliği gerektirir.",
  ],
  [
    "Her dönemde sabit miktarda artan ödeme dizisi nedir?",
    "Doğrusal artımlı seri",
    ["Sabit oranda geometrik artış", "Anüite", "Monopolcü rekabet"],
    "Doğrusal artış sabit miktardır; geometrik artış sabit orandır.",
  ],
]);
add("e-faiz", [
  [
    "Enflasyondan arındırılmış faiz hangisidir?",
    "Reel faiz",
    ["Efektif faiz", "Salt nominal faiz", "Kurmay faiz"],
    "Reel faiz satın alma gücü açısından değerlendirmedir.",
  ],
  [
    "Önceki dönem faizine de faiz işlemesi hangi kavramdır?",
    "Bileşik faiz",
    ["Basit faiz", "Tam rekabet", "Deflasyon"],
    "Bileşik faizde geçmiş faiz sonraki hesaplamanın tabanına katılır.",
  ],
  [
    "Bileşikleşmenin dönem içi etkisini içeren eşdeğer oran hangisidir?",
    "Efektif faiz",
    ["Yalnızca reel faiz", "Gini katsayısı", "Kota"],
    "Efektif faiz bileşikleşmeyi; reel faiz enflasyonu dikkate alır.",
  ],
  [
    "Diğer koşullar sabitken borcun ödenmeme riskinin yükselmesi hangi yönde baskı yaratabilir?",
    "İstenen faiz oranının yükselmesi",
    [
      "Her koşulda faizin sıfırlanması",
      "Enflasyonun kesin bitmesi",
      "Nominal oranın zorunlu olarak negatife dönmesi",
    ],
    "Daha yüksek ödenmeme riski daha yüksek risk primi gerektirebilir; bu kesin bir sonuç garantisi değildir.",
  ],
]);
add("y-temel", [
  [
    "Örgüt ve örgütleme arasındaki doğru ayrım nedir?",
    "Örgüt yapı, örgütleme yapıyı oluşturma sürecidir",
    [
      "İkisi de yalnızca bina demektir",
      "Örgütleme sadece ücret ödemesidir",
      "Örgüt yalnızca kâr eden şirkettir",
    ],
    "Ortak amaç ve iş birliği yapısı ile bunu kurma süreci ayrılır.",
  ],
  [
    "Örgütü bütünü ve çevresiyle ilişkileri içinde görebilmek hangi beceridir?",
    "Kavramsal beceri",
    ["Yalnızca teknik beceri", "Sadece emir yazma", "Sadece muhasebe kaydı"],
    "Kavramsal beceri parçalar arası ilişkileri ve bütünü kavramayı sağlar.",
  ],
  [
    "Hedefe ulaşma derecesi hangi kavramla en doğrudan ilişkilidir?",
    "Etkinlik",
    ["Yalnızca kaynak miktarı", "Monopson", "Sadece standart sayısı"],
    "Etkinlik amaçlara; verimlilik kaynak-çıktı ilişkisine odaklanır.",
  ],
  [
    "İnsanlarla çalışma becerisi hangi yönetim düzeylerinde önemlidir?",
    "Bütün yönetim düzeylerinde",
    ["Sadece ilk kademede", "Sadece genel müdürde", "Hiçbir düzeyde"],
    "İnsani beceriler her kademede gereklidir; teknik ve kavramsal becerilerin göreli ağırlığı değişebilir.",
  ],
]);
add("y-roller", [
  [
    "Yönetici basına örgüt adına açıklama yapıyor. Hangi roldedir?",
    "Sözcü",
    ["Bilgi yayıcı", "Kaynak dağıtıcı", "İzleyici"],
    "Sözcü dışarıya, bilgi yayıcı örgüt içine bilgi aktarır.",
  ],
  [
    "Birimlere bütçe tahsis eden yönetici hangi roldedir?",
    "Kaynak dağıtıcı",
    ["Temsilci", "Yalnızca bağlantı kurucu", "İzleyici"],
    "Sınırlı kaynakların paylaştırılması karar rolüdür.",
  ],
  [
    "Yöneticinin çevreden bilgi toplaması hangi rolü gösterir?",
    "İzleyici",
    ["Sözcü", "Müzakereci", "Temsilci"],
    "İzleyici bilgi toplar; sözcü bilgiyi dışarıya aktarır.",
  ],
  [
    "Yönetici beklenmedik üretim kesintisini çözüyor. Hangi karar rolü öne çıkar?",
    "Kriz çözücü",
    ["Temsilci", "Bilgi yayıcı", "Bağlantı kurucu"],
    "Beklenmedik aksamalara yanıt verme kriz çözücü rolüdür.",
  ],
]);
add("y-plan", [
  [
    "Planlamanın temel çıktısı hangi ikiliyi içerir?",
    "İstenen sonuç ve ona götüren eylemler",
    [
      "Sadece gerçekleşmiş hatalar",
      "Sadece astların isimleri",
      "Yalnızca ürün fiyatı",
    ],
    "Plan amaç ile eylemi birlikte tanımlar.",
  ],
  [
    "Planlama belirsizlik için ne sağlar?",
    "Belirsizlik altında daha tutarlı karar vermeye yardım eder",
    [
      "Tüm belirsizliği kesin yok eder",
      "Geri bildirimi gereksiz kılar",
      "Kontrolü yasaklar",
    ],
    "Plan geleceği garanti etmez; alternatiflerin ve eylemlerin düşünülmesini sağlar.",
  ],
  [
    "Kontrolün kullanacağı ölçütler neden planla ilişkilidir?",
    "Plan amaç ve beklenen sonuçları belirler",
    [
      "Plan yalnızca geçmişi kopyalar",
      "Kontrol amaçla ilgisizdir",
      "Hiçbir sonuç ölçülemez",
    ],
    "Gerçekleşen sonuç hedefe göre değerlendirilir.",
  ],
  [
    "Plan uygulandıktan sonra beklenmeyen sorunlar ortaya çıkarsa ne yapılmalıdır?",
    "Geri bildirimle plan ve eylemler gözden geçirilir",
    [
      "Plan asla değiştirilemez",
      "Her veri yok sayılır",
      "Tüm amaçlar otomatik gerçekleşmiş sayılır",
    ],
    "Planlama öğrenme ve kontrolle bağlantılı bir süreçtir.",
  ],
]);
add("y-orgut", [
  [
    "Sorumluluk verilen kişiye işi yapacak karar hakkının da tanınması hangi ilkedir?",
    "Yetki ve sorumluluk denkliği",
    [
      "Sadece zamana göre bölümleme",
      "Salt uzmanlık gücü",
      "Geleneksel otorite",
    ],
    "İşi başarma sorumluluğuna uygun yetki gerekir.",
  ],
  [
    "Bir yöneticinin doğrudan yönettiği astların kapsamı nedir?",
    "Denetim alanı",
    ["Amaç birliği", "Güç konusu", "Ürün grubu"],
    "Denetim alanı doğrudan bağlı astlarla ilgilidir.",
  ],
  [
    "Değişen çevre koşullarına uyarlanabilen yapı hangi ilkeyi yansıtır?",
    "Esneklik",
    ["Her durumda merkezileşme", "Değişmezlik", "Sadece hiyerarşi sayısı"],
    "Esneklik değişime uyabilmeyi anlatır; görev belirsizliği değildir.",
  ],
  [
    "Üst yönetimin özellikle olağan akıştan önemli sapmalara odaklanması nedir?",
    "İstisnalarla yönetim",
    ["Müşteri temelli bölümleme", "Tam yetkisizlik", "Kurmay gücün tek tanımı"],
    "İstisnalar önemli sapmaları yöneticinin dikkatine taşır.",
  ],
]);
add("y-bolum", [
  [
    "Üretim, pazarlama ve finans birimleri hangi bölümleme ölçütünü gösterir?",
    "Fonksiyon",
    ["Müşteri", "Zaman", "Coğrafya"],
    "Birimler yapılan işlevlere göre ayrılmıştır.",
  ],
  [
    "Bireysel ve kurumsal bankacılık birimleri hangi temeldedir?",
    "Müşteri",
    ["Makine", "Vardiya", "Yalnızca çalışan sayısı"],
    "Hizmet verilen müşteri grubu ölçüt alınmıştır.",
  ],
  [
    "Gece ve gündüz vardiyaları hangi bölümleme türüdür?",
    "Zaman",
    ["Ürün", "Bölge", "Müşteri"],
    "Aynı faaliyet farklı zaman dönemlerinde yürütülür.",
  ],
  [
    "Kesim, montaj ve boyama birimleri hangi temel için en uygun örnektir?",
    "Süreç",
    ["Coğrafya", "Müşteri", "Sayı"],
    "Üretimin aşamaları gruplama ölçütüdür.",
  ],
]);
add("y-yonelt", [
  [
    "Çalışanları motive edip ortak hedefe yönlendirmek hangi işlevdir?",
    "Yöneltme",
    [
      "Sadece şema çizme",
      "Sadece geçmiş veri saklama",
      "Yalnızca finansal iskonto",
    ],
    "Yöneltme insanları harekete geçirme ve çabalarını yönlendirmedir.",
  ],
  [
    "Resmi unvanı olmayan bir kişi ekibi etkiliyorsa hangisi söylenebilir?",
    "Liderlik resmi makam olmadan da ortaya çıkabilir",
    [
      "Liderlik kesinlikle yoktur",
      "Herkes aynı yetkiye sahiptir",
      "Yalnızca kontrol yapılmaktadır",
    ],
    "Liderlik etkileme sürecidir; yalnızca resmi konuma indirgenmez.",
  ],
  [
    "Üstün astına yapılacak işi bildiren talimatın adı nedir?",
    "Emir",
    ["Anüite", "Cari denge", "Bölümlendirme"],
    "Emir bir yönetim aracıdır; yöneltme işlevinin bütünü değildir.",
  ],
  [
    "Yöneltmeyi en iyi açıklayan ifade hangisidir?",
    "İletişim, liderlik, motivasyon ve talimatı birlikte içerebilir",
    [
      "Sadece emir bağırmaktır",
      "Yalnızca görev kutuları çizmektir",
      "Kontrol standardı koymakla tamamen aynıdır",
    ],
    "Yöneltme insan boyutunu ve uygulamaya geçişi kapsar.",
  ],
]);
add("y-guc", [
  [
    "Amir olmadığı halde bilgisiyle başkalarını etkileyen kişinin gücü nedir?",
    "Uzmanlık gücü",
    ["Yalnızca yasal güç", "Zorlayıcı güç", "Sadece ödüllendirme gücü"],
    "Gücün kaynağı resmi makam değil bilgi ve beceridir.",
  ],
  [
    "Prim verme imkânı hangi güç kaynağıdır?",
    "Ödüllendirme gücü",
    ["Uzmanlık gücü", "Yalnızca karizma", "Sadece gelenek"],
    "Değer verilen bir sonucu sağlayabilme ödül gücüdür.",
  ],
  [
    "Güç sahibinin etkileyebildiği kişilerin toplamı nedir?",
    "Güç alanı",
    ["Güç konusu", "Güç kaynağı", "Ekonomik ömür"],
    "Alan kimleri, konu hangi davranışı, kaynak hangi dayanağı sorar.",
  ],
  [
    "Ceza uygulayabilmeye dayanan güç hangisidir?",
    "Zorlayıcı güç",
    ["Benzeşim gücü", "Sadece uzmanlık", "Yalnızca kavramsal beceri"],
    "Yaptırım veya olumsuz sonuç uygulayabilme zorlayıcı güçtür.",
  ],
]);
add("y-yetki", [
  [
    "Meşruiyetini kişiden çok yazılı kurallar ve makamdan alan otorite nedir?",
    "Rasyonel-yasal otorite",
    [
      "Karizmatik otorite",
      "Geleneksel otorite",
      "Ödüllendirme gücünün tek tanımı",
    ],
    "Rasyonel-yasal otorite kişisel hayranlık veya gelenekten farklı bir temele dayanır.",
  ],
  [
    "Karar verene araştırma ve öneri sunan, salt bu rolle emir vermeyen yetki nedir?",
    "Kurmay yetki",
    ["Emir-komuta yetkisi", "Fonksiyonel yetkinin tamamı", "Zorlayıcı güç"],
    "Kurmay rolü danışmanlıktır; nihai karar hakkı salt bu rolden doğmaz.",
  ],
  [
    "Uzmanlık alanında başka birimlerin belirli uygulamasını bağlayıcı biçimde düzenlemek nedir?",
    "Fonksiyonel yetki",
    ["Yalnızca kurmay öneri", "Geleneksel otorite", "Tam yetkisizlik"],
    "Fonksiyonel yetki kendi uzmanlık konusu ile sınırlı yönlendirme içerir.",
  ],
  [
    "Barnard’ın kabul yaklaşımı neyi vurgular?",
    "Astın talimatı kabul etmesinin otoritenin işlemesindeki rolünü",
    [
      "Sadece bina büyüklüğünü",
      "Faiz bileşikleşmesini",
      "Her emrin otomatik kabul edildiğini",
    ],
    "Resmi emrin varlığı ile fiilen kabul edilmesi aynı değildir.",
  ],
]);
add("y-kontrol", [
  [
    "Satışın verdiği teslim tarihini üretim kapasitesiyle uyumlu hale getirmek nedir?",
    "Koordinasyon",
    ["Devalüasyon", "Sadece işe alım", "Yalnızca uzmanlaşma"],
    "Birbirine bağımlı birimlerin faaliyetleri uyumlaştırılır.",
  ],
  [
    "Kontrol sürecinin ilk temel adımı nedir?",
    "Standart belirlemek",
    ["Ceza vermek", "Sonucu ölçmeden hüküm vermek", "Geri bildirimi kaldırmak"],
    "Karşılaştırma için önce beklenen ölçüt belirlenmelidir.",
  ],
  [
    "Ölçülen sonucu standartla karşılaştırdıktan sonra sapma varsa ne gerekir?",
    "Uygun düzeltici eylem",
    [
      "Her koşulda çalışanı suçlamak",
      "Ölçümü unutmak",
      "Hedefi otomatik tamamlanmış saymak",
    ],
    "Düzeltme kişiyi cezalandırmakla aynı şey değildir; süreç veya kaynak düzenlemesi gerekebilir.",
  ],
  [
    "Kontrolün planlamaya katkısı nedir?",
    "Sonuçlar üzerinden geri bildirim sağlamak",
    [
      "Planı gereksiz kılmak",
      "Tüm belirsizliği yok etmek",
      "Sadece resim çizmek",
    ],
    "Kontrol çıktıları yeni plan ve düzeltmelere bilgi verir.",
  ],
]);
add("y-klasik", [
  [
    "İş yöntemlerini bilimsel inceleme ve standartlaştırma ile geliştirme hangi düşünürle eşleşir?",
    "Taylor",
    ["Keynes", "Mayo", "Marx"],
    "Taylor bilimsel yönetimin iş ve yöntem odağını temsil eder.",
  ],
  [
    "Örgütün genel yönetimi ve yönetsel ilkeler hangi düşünürle eşleşir?",
    "Fayol",
    [
      "Taylor’ın yalnızca zaman etüdü",
      "Gini",
      "McGregor’un yalnızca Y varsayımı",
    ],
    "Fayol yönetim süreci ve örgütün bütünü üzerinde durur.",
  ],
  [
    "Kurallar, hiyerarşi ve rasyonel-yasal otorite hangi yaklaşıma yakındır?",
    "Weber’in bürokratik yönetimi",
    ["Sadece insan ilişkileri", "Dezenflasyon", "Piyasa talebi"],
    "Bürokratik model kişiden bağımsız düzeni vurgular.",
  ],
  [
    "Taylor ile Fayol’un odak farkı en iyi nasıl ifade edilir?",
    "Taylor iş yöntemi, Fayol genel yönetim üzerinde durur",
    [
      "İkisi yalnızca döviz kurunu inceler",
      "Fayol sadece faizi inceler",
      "Taylor genel yönetimin tümünü, Fayol yalnızca tek hareketi inceler",
    ],
    "Klasik yaklaşım içinde olmaları aynı analiz odağına sahip oldukları anlamına gelmez.",
  ],
]);
add("y-neoklasik", [
  [
    "İnsan ilişkileri yaklaşımı özellikle hangi etkiyi öne çıkarır?",
    "Sosyal ilişkiler ve grup normları",
    ["Yalnızca makine fiyatı", "Sadece resmi şema", "Sadece ithalat kotası"],
    "Çalışanın sosyal yönü ve informel ilişkiler performansı etkileyebilir.",
  ],
  [
    "X ve Y teorileri en doğru nasıl yorumlanır?",
    "Yöneticilerin insan doğasına ilişkin varsayımları olarak",
    [
      "İnsanların değişmez iki biyolojik türü olarak",
      "Kesin kişilik testi sonucu olarak",
      "İki ayrı faiz formülü olarak",
    ],
    "Varsayımlar yöneticinin davranışını etkiler; insanları değişmez iki kutuya ayırmak değildir.",
  ],
  [
    "Uygun koşullarda bireyin sorumluluk ve öz yönetim gösterebileceği düşüncesi hangisidir?",
    "Y varsayımı",
    ["X varsayımı", "Monopol", "Sadece zorlayıcı güç"],
    "Y yaklaşımı uygun koşulların ve bireyin kapasitesinin önemini vurgular.",
  ],
  [
    "Hawthorne araştırmaları için hangi yorum daha dikkatli ve doğrudur?",
    "Sosyal ortam ve grup etkileri önemlidir; tek nedene indirgenmemelidir",
    [
      "İlgi her koşulda kesin aynı üretim artışını sağlar",
      "Fiziksel koşullar hiçbir zaman önemli değildir",
      "Tüm bulgular sadece ücret formülüdür",
    ],
    "Çalışma ortamındaki etkiler çok boyutludur; tek bir kesin sonuç ezberlemek yanıltır.",
  ],
]);
add(
  "e-fiyat",
  [
    [
      "Mevcut vizeden: Fiyatlar genel düzeyinde sürekli bir düşüşün adı nedir?",
      "Deflasyon",
      ["Devalüasyon", "Revalüasyon", "Enflasyon", "Stagflasyon"],
      "Sabit veya yönetilen kurdaki para değer değişimleri devalüasyon/revalüasyon; genel fiyatların düşmesi deflasyondur.",
    ],
  ],
  "vizeden uyarlama",
);
add(
  "e-faiz",
  [
    [
      "Mevcut vizeden: Yıl içi bileşik faiz etkisini de içeren yıllık oran hangisidir?",
      "Efektif faiz",
      ["Nominal faiz", "Reel faiz", "Basit faiz", "Negatif faiz"],
      "Vize soru 2’nin kavramsal karşılığıdır; burada hesaplama yapılmaz.",
    ],
    [
      "Mevcut vizeden: Diğer koşullar sabitken hangisi faiz artışına yol açan risklerden biri değildir?",
      "Kredi kullanırken daha kısa vadenin tercih edilmesi",
      [
        "Beklenen enflasyonun artması",
        "Ödenmeme riskinin yükselmesi",
        "Likidite riskinin artması",
      ],
      "Vize soru 4’te kısa vade diğer risk artışlarından ayrılır; gerçek faiz yapısı tek bir etkene bağlı değildir.",
    ],
  ],
  "vizeden uyarlama",
);
add(
  "e-piyasa",
  [
    [
      "Mevcut vizeden: Çok satıcı ve tek alıcının bulunduğu piyasa hangisidir?",
      "Monopson",
      ["Monopol", "Duopol", "Oligopol", "Tam rekabet"],
      "Vize soru 3. Tek olan taraf alıcıdır.",
    ],
  ],
  "vizeden uyarlama",
);
add(
  "e-zaman",
  [
    [
      "Mevcut vize diyagramından: Her dönemde aynı miktar eklenerek yükselen ödeme dizisi hangisidir?",
      "Doğrusal artımlı seri",
      ["Tek ödeme", "Anüite", "Geometrik artımlı seri", "Düzensiz seri"],
      "Vize soru 5’te tutarlar sabit miktarda artar. Sabit oranlı artışla karıştırma.",
    ],
    [
      "Mevcut vizedeki klasik soruya hazırlık: Ekonomik eşdeğerlik hangi ifadeyle açıklanır?",
      "Farklı akışların belirli faiz ve tarihte aynı ekonomik değeri taşıması",
      [
        "Her tarihte aynı nakit toplamının bulunması",
        "Faiz oranının hiçbir etkisinin olmaması",
        "Yalnızca muhasebe kârlarının eşit olması",
      ],
      "Vize soru 7 klasik biçimdedir. Buradaki seçenekli soru, tanımı öğrenmek için hazırlanmış bir uyarlamadır.",
    ],
  ],
  "vizeden uyarlama",
);
add(
  "e-fiyat",
  [
    [
      "Mevcut vizedeki boşluk doldurma: Üretim girdileri pahalanınca ortaya çıkan fiyat baskısı hangi enflasyondur?",
      "Maliyet",
      ["Talep", "Çekirdek", "Manşet"],
      "Vize soru 6’nın cevap alanı maliyettir; soru burada seçenekli çalışmaya uyarlanmıştır.",
    ],
  ],
  "vizeden uyarlama",
);
add("e-arz", [
  [
    "Denge fiyatının altında bağlayıcı bir fiyat tavanı temel modelde neye yol açabilir?",
    "Talep fazlasına",
    [
      "Arz fazlasına",
      "Talep ve arzın kesin sıfırlanmasına",
      "Dengenin hiçbir zaman değişmemesine",
    ],
    "Tavanın düşük kaldığı fiyatta alınmak istenen miktar satılmak istenenden fazla olabilir.",
  ],
  [
    "Fiyat tabanı neyi ifade eder?",
    "İzin verilen en düşük fiyatı",
    [
      "İzin verilen en yüksek fiyatı",
      "Talep eğrisinin her noktadaki eğimini",
      "Yalnızca ihracat miktarını",
    ],
    "Taban alt sınır, tavan üst sınırdır. Sonuçları yorumlarken sınırın bağlayıcı olup olmadığına bakılır.",
  ],
]);
add("e-fiyat", [
  [
    "Resesyon ile stagflasyonun farkı için hangisi doğrudur?",
    "Stagflasyonda durgunluğa enflasyon da eşlik eder",
    [
      "Her resesyonda enflasyon mutlaka yükselir",
      "Stagflasyon genel fiyatların kesin düşmesidir",
      "İkisi de yalnızca kurun yükselmesidir",
    ],
    "Ekonomik daralma tek başına yüksek enflasyon şartı içermez. Stagflasyon bu iki sorunun birlikte yaşanmasıdır.",
  ],
]);
add("e-dis", [
  [
    "Borç ödemelerinin yapılamayacağının açıklanması ve ertelenmesi hangi kavramla ilişkilidir?",
    "Moratoryum",
    ["Revalüasyon", "Çekirdek enflasyon", "Anüite"],
    "Moratoryum borç ödeme durumudur; kur veya genel fiyat değişimi değildir.",
  ],
  [
    "Avro kullanmak ile Avro Bölgesi üyesi olmak için hangisi doğrudur?",
    "Avro kullanımı tek başına bölge üyeliği sağlamaz",
    [
      "Avro kullanan her yer otomatik AB üyesidir",
      "AB üyelerinin tümü mutlaka aynı anda avro kullanır",
      "Avro Bölgesi yalnızca bir dış ticaret açığı türüdür",
    ],
    "Avro Bölgesi, avroyu benimseyen AB üyelerini kapsar. AB dışındaki bazı yerler de avro kullanabilir.",
  ],
]);
add("e-politika", [
  [
    "Orta Vadeli Programdaki bir hedef nasıl okunmalıdır?",
    "Bir politika ve planlama hedefi olarak",
    [
      "Kesinleşmiş gerçekleşme verisi olarak",
      "Her bireye garanti edilen gelir olarak",
      "Sadece bir piyasa türü olarak",
    ],
    "Program hedefi geleceğe yöneliktir; gerçekleşmiş sonuçla eş anlamlı değildir.",
  ],
]);
export const questions = bank;
