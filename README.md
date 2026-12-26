# Vexa

Bu paket React, TypeScript ve Vite kaynaklarını, Android projesini ve Supabase SQL dosyalarını içerir. Birebir görüşmeler için WebRTC ve mevcut Vexa hesabı kullanılır.

## Örnek hesapla dene

Node.js 22.13 veya daha yeni bir sürümle proje kökünde çalıştır.

```sh
npm ci
npm run demo
```

Terminalde gösterilen yerel adresi açıp **Giriş yap** düğmesine bas. Demo, örnek kişi ve gruplarla çalışır. Gerçek bir hesap açmaz, şifre almaz, e-posta ya da ağ üzerinden mesaj göndermez. Gönderdiğin örnek mesajlar sayfa yenilenince sıfırlanır. 
Bir kişiyle sohbeti aç. Üstteki telefon simgesiyle sesli, kamera simgesiyle görüntülü aramayı dene.

- **Örnekle dene** sessiz bir ses kanalı ve görüntülü aramada örnek bir çizim kullanır.
- **Cihazımla dene** mikrofonu ve görüntülü aramada kamerayı izin verince açar. Mikrofon çubuğu ses seviyeni gösterir. Kendi sesin hoparlöre geri verilmez.
- **Gelen aramayı dene** örnek bir çağrı gösterir. Görüntülü aramayı **Sadece ses** ile kamerayı açmadan da yanıtlayabilirsin.

Demo iki WebRTC ucunu tek sekmede çalıştırır. Kimseyi aramaz. Bağlantı kurulamazsa **Yerel önizleme** yazar. Bu durumda sadece ekran ve cihaz denetimlerini deneyebilirsin.

## Mevcut projede çalıştır

1. Yerel geliştirme için `.env.example` dosyasını `.env.local` adıyla kopyala.
2. Mevcut Supabase projesinin adresini `VITE_SUPABASE_URL` ve istemciye açık anon anahtarını `VITE_SUPABASE_ANON_KEY` alanına ekle. Bu iki değer istemci paketine dahil olur. Burada sunucu anahtarı kullanma.
3. `npm run dev` ile uygulamayı başlat. Web ve Android için mevcut Google giriş yönlendirmeleri korunur.

## Gerçek hesaplar arasında arama

- Mevcut Vexa kurulumunda `public.vexa_calls` varsa önce şemasını, erişim kurallarını ve durum geçişlerini `supabase/vexa_calls.sql` ile karşılaştır. Mevcut tabloyu silme. SQL betiği tanımadığı bir arama tablosu varsa değişiklik yapmadan durur. Şema zaten uyumluysa yeniden kurulum gerekmez.
- Tablo yoksa önce ayrı bir Supabase test projesinde, Vexa'nın kullanıcı ve arkadaşlık tablolarını kurduktan sonra `supabase/vexa_calls.sql` dosyasını SQL Editor ile çalıştır. Bu dosya tüm Vexa veritabanını kurmaz. `auth.users` ve `public.friend_requests` gerekir. Gizlilik ve engel tabloları varsa onları da denetler. Arama kayıtlarına yalnızca katılımcılar erişebilir. Ses ve görüntü bu tabloda saklanmaz.
- `vexa_calls` için Supabase Realtime değişikliklerini etkinleştir. Bağlantı yokken uygulama kayıtları belli aralıklarla tekrar kontrol eder. Arama alabilmek için uygulamanın açık ve oturumun etkin olması gerekir. Kapalı tarayıcıya yeni bildirim servisi eklenmedi.
- Uzak cihazlarda HTTPS kullan. Sesli aramada mikrofon, görüntülü aramada kamera ve mikrofon izni gerekir. Görüşme sırasında kamera düğmesiyle görüntüyü açıp kapatabilirsin. **Küçült** görüşmeyi sürdürür. **Aramayı bitir** cihazları ve varsa ekran paylaşımını kapatır.
- Farklı ağlar arasında doğrudan medya bağlantısının kurulamadığı durumlar için TURN gerekir. İstemci `vexa-turn` adlı Supabase Edge Function üzerinden geçici erişim bilgileri içeren `{ iceServers: RTCIceServer[] }` yanıtını bekler. İşlev yoksa yalnızca STUN ve doğrudan bağlantı denenir. Kalıcı TURN anahtarını istemciye ekleme.
- Canlıya geçmeden önce iki farklı cihazda, arkadaş olan iki test hesabıyla sırasıyla sesli arama, kamerayı açma, sessize alma, kapatma, gelen görüntülü aramayı sadece sesle kabul etme ve reddetme akışlarını dene. Bir cihazı mobil veriye alıp görüşmeyi tekrarla. İki tarafta da konuşma ve görüntü iletimini, arama kaydını ve kapatınca tarayıcıdaki cihaz göstergelerinin söndüğünü kontrol et.

## Test ve dağıtım

- `npm test` arama iptali, cihaz izinleri, sohbet taslakları ve Türkçe arama testlerini çalıştırır.
- İsteğe bağlı bütünleşme testleri için proje kökünden `cd tests/integration`, ardından `npm ci --ignore-scripts` ve `npm test` çalıştır. Bu testler yerel PostgreSQL üzerinde erişim kurallarını, iki yerel WebRTC ucu arasında yapay ses ve video paketlerini sınar. Gerçek hesap, mikrofon ve kamera gerekmez. Diğer komutlardan önce `cd ../..` ile proje köküne dön.
- `npm run build` mevcut Python 3 betiğiyle zil seslerini hazırlar, TypeScript kontrolünü yapar ve üretim dosyalarını `dist` klasörüne yazar.
- `npm run build:demo` yalnızca örnek hesapla çalışan önizlemeyi derler.
- Vercel’de mevcut proje için üretim komutu `npm run build`, çıktı klasörü `dist`. Mevcut iki Supabase ortam değişkenini koru. ZIP'i açtığında `package.json` içeren dizin proje köküdür.

Canlıya geçmeden önce gerçek bir test hesabıyla kayıt, doğrulama, Google girişi, şifre sıfırlama, iki kullanıcı arasında ve grupta mesaj iletimi ile Android yönlendirmelerini kontrol et. Bu sürümde gerçek hesapla uçtan uca doğrulama yapılmadı.

## Değişiklikler

- Giriş, kayıt, doğrulama e-postası ve şifre yenileme ekranları yenilendi. Tema tercihi cihazda saklanır. Onay bağlantısını yeniden göndermek için **Yardım** menüsünü aç.
- Sohbet uygulaması oturum açıldıktan sonra yüklenir. Reklam betiğinin yinelenen kopyası kaldırıldı.
- Sohbet listesinde kişi, kullanıcı adı, son birebir mesaj veya grup adına göre arama yapılabilir. Türkçe karakterleri yazmadan da sonuç bulunabilir.
- Birebir sohbetlerde ve gruplarda henüz gönderilmeyen metinler kullanıcıya ve sohbete göre sekme depolamasında tutulur. Gönderilen metin ve çıkışta kalan taslaklar temizlenir. Dosyalar, ses kayıtları ve mesaj düzenlemeleri taslak olarak saklanmaz.
- Bilgisayarda Enter mesajı gönderir, Shift + Enter yeni satır ekler. Dokunmatik cihazda yeni satır için Enter, göndermek için ekrandaki düğme kullanılabilir.

Manrope yazı tipi ve lisansı `public/welcome` klasöründedir.
