# Gently

Bu bağımsız Next.js uygulaması üç sayfa sunar.

- `/` Gently ana sayfası
- `/gently/trends` pazar önerileri
- `/gently/demo-letter` demo talebi ve Calendly

Formların kullandığı `POST /api/leads` sunucu üzerinde çalışır. Dağıtım için Node.js destekli bir Next.js ortamı gerekir. Yalnızca statik dosya barındıran bir ortamda formlar çalışmaz.

## Yerel kurulum

Node.js 26 ve npm ile doğrulandı. Proje kökünde çalıştırın.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Yerel form gönderimini etkinleştirmek için .env.local içindeki üç alanı doldurun ve sunucuyu yeniden başlatın. Gizli değerleri Git'e veya istemci koduna eklemeyin.

## Yayın

Dağıtım dizini package.json dosyasının bulunduğu klasördür. Sunucu ortamında şu değişkenleri tanımlayın.

| Değişken | Değer |
| --- | --- |
| RESEND_API_KEY | Resend gönderim anahtarı |
| LEADS_FROM_EMAIL | Resend üzerinden gönderime yetkili adres |
| LEADS_TO_EMAIL | Demo, plan ve pazar önerisi taleplerini alacak ekip adresi |

```sh
npm ci
npm run lint
npm run build
npm test
npm start
```

Next.js yönetimli bir ortamda kurulum ve derleme komutları sırasıyla npm ci ve npm run build olur. Kendi sunucunuzda npm start, PORT ortam değişkenini kullanır. Ters proxy kullanıyorsanız orijinal Host başlığını koruyun. İstek sınırı çalışan sunucu süreci başınadır.

## Yayın öncesi kontroller

- Sunucu değişkenleri eksikse formlar 503 döndürür. Otomatik testler gerçek mesaj göndermeden bildirimleri denetler.
- Demo formu onaydan sonra mevcut https://calendly.com/furkantpack/30min takvimini açar. Canlıya geçmeden önce takvim hesabını, hello@gently.ai iletişim adresini ve ekip gelen kutusunu doğrulayın.
- Ana sayfadaki müşteri kartlarını, logo kullanım izinlerini ve kampanya koşullarını içerik sahibiyle doğrulayın.
- Testler derleme çıktısını kullanır. Kaynak değişikliklerinden sonra npm run build ve npm test komutlarını yeniden çalıştırın.

## SEO

Derlemeden önce `NEXT_PUBLIC_SITE_URL` değerini sitenin tam kök adresine ayarlayın (varsayılan `https://gently.work`). Alan adı değiştiğinde statik metadata, robots.txt ve sitemap.xml için yeniden derleyin.
