# sözel. — Vize çalışma koçun

Mühendislik Ekonomisi ve Yönetim ve Organizasyon derslerinin **yalnızca sözel vize konuları** için Türkçe web uygulaması.

- 23 konu anlatımı: 12 ekonomi, 11 yönetim.
- 105 açıklamalı soru; 7 tanesi öğrencinin verdiği vize fotoğrafından uyarlama.
- 79 kavram kartı, aralıklı tekrar, yanlışlar defteri ve konu kaydetme.
- Her konuda klasik soru, örnek cevap ve öz değerlendirme ölçütleri.
- Ders, konu ve soru kaynağı filtreli süreli deneme.
- Mobil uyumlu arayüz, tarayıcıda kayıt, hesap ve cihazlar arası senkronizasyon kodu.

**Yerel uygulama ve Supabase veritabanı hazırdır.** Bu bilgisayarda gerçek proje bağlantısı `.env.local` dosyasına eklendi. Gerçek veritabanında kullanıcıya özel okuma/ekleme kuralları ve API bağlantısı doğrulandı. Vercel hesabı yeniden giriş istediğinden dağıtım henüz yapılamadı; gerçek kullanıcı girişi ve cihazlar arası senkronizasyonun uçtan uca testi bekliyor. Güncel proje bilgileri ve kalan işler: [Dağıtım durumu](docs/DEPLOYMENT.md).

## Bilgisayarında aç

Node.js 22 veya 24 LTS kullan. Bu proje Node.js 24.12.0 ile doğrulandı.

```sh
npm ci
npm run dev
```

[Yerel uygulamayı aç](http://127.0.0.1:3000). Windows'ta **Baslat.cmd** dosyasını çift tıklayabilirsin. Terminal açık kaldığı sürece uygulama çalışır.

Üretim sürümünü yerelde çalıştırmak için:

```sh
npm run build
npm start
```

## Vercel'e dağıt

1. **Add New → Project** ile `suatalper/sozel-vize-kocu` özel deposunu içe aktar. Vercel'in GitHub bağlantısı bu depoya erişebilmeli.
2. **Framework Preset: Next.js**, **Root Directory: .** seçili kalsın. Özel output directory veya `vercel.json` gerekmez.
3. Senkronizasyon için aşağıdaki iki ortam değişkenini ekle. Sadece yerel kayıtla kullanacaksan boş bırakabilirsin.
4. **Deploy** ile dağıt. Supabase kullanıyorsan çıkan adresi yönlendirme ayarlarına ekle.

`NEXT_PUBLIC_` değerleri derleme sırasında tarayıcı paketine yerleşir; değişiklikten sonra yeniden dağıtım yap.

## Hesap ve senkronizasyonu etkinleştir

Supabase Auth + Postgres kullanılır. Ücretli yapay zekâ anahtarı gerekmez.

Bu uygulamanın Supabase projesi zaten oluşturuldu: `erefvevmnrzvhtgbvenz`. Yeni proje oluşturmadan önce [dağıtım durumuna](docs/DEPLOYMENT.md) bak. Aşağıdaki adımlar sıfırdan bağımsız kurulum içindir.

1. [Supabase](https://supabase.com/dashboard)'de sana ait bir proje oluştur.
2. **SQL Editor**'de [supabase/schema.sql](supabase/schema.sql) içeriğini çalıştır. Tablo ve her hesabın yalnızca kendi kayıtlarını okuyup ekleyebilmesini sağlayan kurallar kurulur.
3. Projenin **Connect / API Keys** bölümünden proje URL'sini ve **publishable key** değerini al.
4. Yerelde `.env.example` dosyasını `.env.local` adıyla kopyalayıp doldur:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://PROJE-REFERANSIN.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=SUPABASE-PUBLISHABLE-KEY
```

5. Vercel **Project Settings → Environment Variables** altında aynı iki adı ekle. **Secret / service_role anahtarını bu alanlara koyma.** Tarayıcı publishable key kullanır; veri erişimi SQL'deki kullanıcı kurallarıyla sınırlıdır.
6. Supabase **Authentication → Providers / Sign In** bölümünde e-posta ve şifre girişini etkin tut. En az 8 karakterlik şifre kullan. E-posta doğrulamasını açık tutman önerilir.
7. **Authentication → URL Configuration** altında Site URL'yi dağıtım adresine ayarla. Redirect URLs listesine `http://127.0.0.1:3000`, kullanıyorsan `http://localhost:3000` ve tam Vercel adresini ekle. Doğrulama ve şifre yenileme bağlantıları bu adreslere döner. E-posta sağlayıcının gönderim sınırları varsa uygun SMTP ayarını tamamla.
8. Yerel sunucuyu yeniden başlat veya Vercel'de yeniden dağıt. Uygulamadaki bulut simgesinden hesap oluşturup giriş yap.

### Bağlantıdan sonra doğrula

1. Bilgisayarda A hesabıyla giriş yap; bir konu tamamla ve bir soru çöz. **Şimdi eşitle** düğmesine bas, “Senkronize” durumunu gör.
2. Telefonda aynı A hesabıyla giriş yap. Aynı çalışmaların geldiğini kontrol et.
3. İki cihazda farklı sorular çöz, yeniden eşitle. İki çalışmanın da korunması gerekir.
4. Ayrı bir B hesabıyla giriş yap. A hesabının kayıtları görünmemelidir.
5. Şifre yenileme e-postasını ve doğrulama dönüş adresini kendi alan adında dene.

Misafir kayıtları otomatik hesaba taşınmaz. Hesap sayfasındaki **Misafir çalışmalarımı ekle** düğmesiyle aktarılır. Yerel kayıtlar hesaba göre ayrılır. Yeni çalışmalardan sonra, pencereye dönüldüğünde, internet geri geldiğinde ve 30 saniyelik aralıklarla eşitleme denenir; elle de tetiklenebilir.

## İçerik ve sınırlar

4 PDF'nin 83 sayfası ve 41 yönetim fotoğrafı incelendi. Ekonominin vize fotoğraflarından yalnızca sözel sorular uyarlandı. Formül ve final arşivi vize bankasının kaynağı sayılmadı. Ham dosyalar depoya yüklenmedi.

Yönetim fotoğrafı 001'de ara sınav 8. haftada göründüğü için ilk 7 haftanın konuları esas alındı. Eksik temel kavramlar, yönetici rolleri, planlama, koordinasyon-kontrol, klasik ve neo-klasik teoriler OpenStax ile tamamlandı. TCMB ve ECB kaynakları belirli ekonomi kavramlarını netleştirmek için kullanıldı. Her konuda dosya/sayfa veya fotoğraf numarası ve ilgili dış kaynak bağlantıları var.

İzlencedeki zorunlu okuma kitaplarının tam metinleri elde yok. Kitaplara özgü ayrıntıların ve bu yılki kesin sınav sınırının doğrulandığı iddia edilmez. Dönemsel ekonomi sayıları ve ülke sıralamaları ezber sorularına dönüştürülmedi. Uygulamanın **Kaynaklar ve kapsam** bölümü bu sınırları açıklar.

Klasik cevap alanı öz değerlendirmedir; otomatik yapay zekâ puanı yoktur. Yazılı taslak ekrandan ayrılınca silinir ve buluta gönderilmez. Hesapta tutulanlar konu tamamlama, kaydetme, soru doğruluğu ve kart tekrarlarıdır. Süren denemeden çıkılırsa gönderilmemiş cevaplar saklanmaz.

## Kontroller

```sh
npm test
npm run typecheck
npm run build
```

9 otomatik test; içerik kimlikleri ve kaynak bağlantıları, olay birleştirme, hesap anahtarlarının ayrılması, yanlışın doğru tekrarla düzelmesi, tekrar süreleri ve bozuk veri reddini kontrol eder. Tarayıcıda konu tamamlama/kaydetme, klasik cevap karşılaştırma, yanlış → doğru tekrar akışı, sayfa yenilemesiyle kayıt, deneme sonucu, kart tekrarı ve kavram araması doğrulandı. 390 px telefon görünümünde yatay taşma veya konsol hatası görülmedi. Ayrıca gerçek Supabase veritabanında iki hesabın ayrılması, başka hesap adına eklemenin engellenmesi ve yinelenen kaydın yok sayılması test edildi. Auth ayarları API'si 200, oturumsuz kayıt okuma isteği 401 döndü. Gerçek kullanıcı girişi ve cihazlar arası senkronizasyon uçtan uca henüz sınanmadı.

## Kaynak kodu

`src/data/`: içerik ve kaynaklar. `src/components/`: çalışma ekranları. `src/lib/use-study.ts`: yerel kayıt ve bulut birleştirme. `supabase/schema.sql`: kullanıcıya özel erişim kuralları. Fontlar uygulamayla paketlenir; Google Fonts isteği yapılmaz.

Teknik referanslar: [Next.js](https://nextjs.org/docs/app), [Vercel'de Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs), [Supabase Auth](https://supabase.com/docs/guides/auth), [satır düzeyinde güvenlik](https://supabase.com/docs/guides/database/postgres/row-level-security).
