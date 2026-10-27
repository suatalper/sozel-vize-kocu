# Dağıtım durumu — 27 Ekim 2026

## Supabase

- Organizasyon: Suat Alper Freelance
- Proje: sozel-vize-kocu
- Proje referansı: `erefvevmnrzvhtgbvenz`
- Bölge: Frankfurt (`eu-central-1`)
- Oluşturma sırasında sorgulanan proje bedeli: aylık 0
- `study_events` tablosu ve kullanıcıya özel erişim kuralları kuruldu.
- Giriş yapılmadan kayıt okuma kapalıdır. Giriş yapan kullanıcı yalnızca kendi kayıtlarını okuyup ekleyebilir; güncelleme/silme yetkisi yoktur.
- Gerçek veritabanında iki geçici kullanıcıyla okuma ayrımı, başka hesaba kayıt eklemenin engellenmesi ve aynı kaydın iki kez eklenmesinin önlenmesi doğrulandı. Test işlemi geri alındı; test kullanıcıları ve kayıtları kalıcı tutulmadı.
- Supabase güvenlik danışmanı sorun bildirmedi. Yeni oluşturulan indeks için henüz kullanılmamış olma bilgisi normaldir.
- Proje URL'si ve publishable anahtar yerelde Git'in dışladığı `.env.local` dosyasına eklendi. Secret/service-role anahtarı kullanılmadı.
- Auth ayarları API'si 200 döndü; e-posta/şifre girişi, kayıt ve e-posta doğrulaması etkin.
- Giriş yapmadan kayıt okumayı deneyen HTTP isteği 401 döndü.

## Kalan adımlar

Vercel bağlantısı yeniden giriş istediği için henüz Vercel projesi veya dağıtımı oluşturulmadı.

1. Vercel bağlantısını yenile.
2. GitHub'daki `suatalper/sozel-vize-kocu` deposundan projeyi oluştur.
3. `.env.example` içindeki iki değişkeni yereldeki gerçek bağlantı değerleriyle Vercel'e ekle.
4. Üretim dağıtımını yap.
5. Supabase Auth Site URL ve Redirect URLs listesine gerçek üretim adresini ekle.
6. Gerçek kullanıcı girişi ve iki cihaz arasındaki senkronizasyonu uçtan uca doğrula. Bu test henüz yapılmadı.

Yeni bir Supabase projesi oluşturma; yukarıdaki proje bu uygulama için hazırlandı.
