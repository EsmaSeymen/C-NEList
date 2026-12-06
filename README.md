# CineList – Film Keşif ve Favori Platformu

**CineList**, kullanıcıların filmleri keşfedebildiği, türlere göre filtreleyebildiği, IMDb puanı ve çıkış yılına göre sıralayabildiği, film detaylarını inceleyebildiği ve beğendikleri filmleri `LocalStorage` kullanarak favorilerine kaydedebildiği modern, koyu temalı ve tamamen responsive bir web platformudur.

## Özellikler

- **3 Sayfalık Yapı:**
  - `index.html`: Hero karşılama alanı, canlı film arama, kategori filtreleme, öne çıkan ve popüler filmler, film öneri formu.
  - `movies.html`: Tüm filmlerin yer aldığı katalog, ada göre arama, türe göre filtreleme, IMDb puanı ve çıkış yılına göre sıralama, film sayısı göstergesi.
  - `favorites.html`: `LocalStorage` tabanlı kalıcı favori listesi, favoriden çıkarma, listeyi temizleme ve boş liste bilgilendirmesi.
- **Film Detay Penceresi (Modal):** Herhangi bir film kartına tıklandığında afiş, açıklama, yönetmen, oyuncular, yıl, tür ve IMDb puanı görüntülenir.
- **Form Doğrulama:** Film öneri formunda boş alan ve e-posta format kontrolü JavaScript ile yapılır.
- **Koyu Sinematik Tasarım:** HTML5, CSS3 (Flexbox & Grid, Media Queries) ve Vanilla JavaScript ile framework kullanılmadan geliştirilmiştir.
- **GitHub Pages Uyumlu:** Tüm dosya yolları göreceli (`css/style.css`, `js/main.js`, `assets/images/...`) olarak yapılandırılmıştır.

## Klasör Yapısı

```text
CineList/
├── index.html
├── movies.html
├── favorites.html
├── css/
│   └── style.css
├── js/
│   ├── movies.js
│   ├── main.js
│   └── favorites.js
├── assets/
│   └── images/
└── README.md
```

## Kurulum ve Çalıştırma

1. Depoyu bilgisayarınıza indirin veya klonlayın.
2. `index.html` dosyasını tarayıcınızda açın veya bir yerel sunucu (ör. VS Code Live Server) ile çalıştırın.
