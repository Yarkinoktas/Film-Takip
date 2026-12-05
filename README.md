# Film / Dizi Takip

React ile geliştirilmiş, film ve dizi keşfedip kişisel liste tutabildiğim bir uygulama. Veriler TMDB API'sinden gelir.

## Özellikler

- **Ekle:** Keşfet sekmesinden veya arama sonuçlarından listeye film/dizi ekleme
- **Listele:** Afişli kartlar, durum filtresi (İzlenecek / İzleniyor / İzlendi), Favoriler sekmesi
- **Güncelle:** Durum ve puan düzenleme (10 üzerinden, ondalıklı, yıldızlı gösterim)
- **Sil:** Listeden kaldırma
- **Detay sayfası:** Özet, süre, türler, yönetmen ve oyuncu listesi
- Veriler tarayıcının localStorage alanında saklanır

## Kullanılan Teknolojiler

- React (Vite)
- React Router
- Tailwind CSS
- TMDB API
- localStorage

## Kurulum

    npm install
    npm run dev

Proje kökünde `.env.local` dosyası oluşturup TMDB API anahtarını ekle:

    VITE_TMDB_KEY=api_anahtarin

## Ekran Görüntüleri

![Ana ekran](screenshots/ana-ekran.png)

## Canlı Demo
https://film-takip.netlify.app