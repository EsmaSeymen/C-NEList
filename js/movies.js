/**
 * CineList - Film ve Dizi Verileri ile Favori Yardımcı Fonksiyonları
 * Tüm film ve dizi nesneleri bir dizi (array) içerisinde tutulur.
 * Favori işlemleri LocalStorage üzerinden yönetilir.
 */

const MOVIES = [
  {
    id: 1,
    type: "Film",
    title: "Yıldızlararası",
    year: 2014,
    genre: "Bilim Kurgu",
    rating: 8.7,
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    description:
      "İnsanlığın dünyadaki yaşamının sona ermek üzere olduğu bir gelecekte, bir grup kaşif galaksiler arası bir solucan deliğinden geçerek insanlık için yeni bir yuva arar.",
    poster: "assets/images/poster-interstellar.jpg",
    featured: true,
    popular: true
  },
  {
    id: 2,
    type: "Film",
    title: "Başlangıç",
    year: 2010,
    genre: "Bilim Kurgu",
    rating: 8.8,
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    description:
      "Rüya paylaşım teknolojisini kullanarak bilinçaltından sır çalan yetenekli bir hırsıza, bu kez bir fikri zihne yerleştirme görevi verilir.",
    poster: "assets/images/poster-inception.jpg",
    featured: true,
    popular: true
  },
  {
    id: 3,
    type: "Film",
    title: "Kara Şövalye",
    year: 2008,
    genre: "Aksiyon",
    rating: 9.0,
    director: "Christopher Nolan",
    cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
    description:
      "Batman, Gotham şehrini kaosa sürükleyen zeki ve acımasız suç dehası Joker ile hem ahlaki hem de fiziksel olarak en büyük sınavını verir.",
    poster: "assets/images/poster-dark-knight.jpg",
    featured: true,
    popular: true
  },
  {
    id: 4,
    type: "Film",
    title: "Parazit",
    year: 2019,
    genre: "Gerilim",
    rating: 8.5,
    director: "Bong Joon-ho",
    cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    description:
      "Yoksul Kim ailesinin üyeleri, teker teker varlıklı Park ailesinin evinde farklı işlere girer; ancak beklenmedik bir sır her şeyi altüst eder.",
    poster: "assets/images/poster-parasite.jpg",
    featured: true,
    popular: false
  },
  {
    id: 5,
    type: "Film",
    title: "Whiplash",
    year: 2014,
    genre: "Dram",
    rating: 8.5,
    director: "Damien Chazelle",
    cast: "Miles Teller, J.K. Simmons, Melissa Benoist",
    description:
      "Hırslı bir genç caz davulcusu, acımasız eğitim yöntemleriyle tanınan müzik öğretmeni tarafından sınırlarının sonuna kadar zorlanır.",
    poster: "assets/images/poster-whiplash.jpg",
    featured: false,
    popular: true
  },
  {
    id: 6,
    type: "Film",
    title: "Örümcek-Adam: Örümcek Evreninde",
    year: 2018,
    genre: "Animasyon",
    rating: 8.4,
    director: "Bob Persichetti, Peter Ramsey",
    cast: "Shameik Moore, Jake Johnson, Hailee Steinfeld",
    description:
      "Genç Miles Morales, paralel evrenlerden gelen diğer Örümcek kahramanlarla güçlerini birleştirerek tüm gerçekliği tehdit eden tehlikeyi durdurmaya çalışır.",
    poster: "assets/images/poster-spiderverse.jpg",
    featured: false,
    popular: true
  },
  {
    id: 7,
    type: "Film",
    title: "Dune: Çöl Gezegeni",
    year: 2021,
    genre: "Bilim Kurgu",
    rating: 8.0,
    director: "Denis Villeneuve",
    cast: "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac",
    description:
      "Genç Paul Atreides, ailesinin geleceğini korumak için evrendeki en tehlikeli gezegen olan Arrakis'e doğru destansı bir yolculuğa çıkar.",
    poster: "assets/images/poster-dune.jpg",
    featured: true,
    popular: false
  },
  {
    id: 8,
    type: "Film",
    title: "Gladyatör",
    year: 2000,
    genre: "Macera",
    rating: 8.5,
    director: "Ridley Scott",
    cast: "Russell Crowe, Joaquin Phoenix, Connie Nielsen",
    description:
      "İhanete uğrayan Romalı general Maximus, ailesinin intikamını almak ve adaleti sağlamak için arenalarda gladyatör olarak savaşır.",
    poster: "assets/images/poster-gladiator.jpg",
    featured: false,
    popular: true
  },
  {
    id: 9,
    type: "Film",
    title: "Oppenheimer",
    year: 2023,
    genre: "Dram",
    rating: 8.3,
    director: "Christopher Nolan",
    cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
    description:
      "Fizikçi J. Robert Oppenheimer'ın Manhattan Projesi kapsamındaki çalışmaları ve dünyayı değiştiren kararlarının dramatik öyküsü.",
    poster: "assets/images/poster-oppenheimer.jpg",
    featured: true,
    popular: false
  },
  {
    id: 10,
    type: "Film",
    title: "Mad Max: Fury Road",
    year: 2015,
    genre: "Aksiyon",
    rating: 8.1,
    director: "George Miller",
    cast: "Tom Hardy, Charlize Theron, Nicholas Hoult",
    description:
      "Kıyamet sonrası çorak topraklarda hayatta kalmaya çalışan Max ve Furiosa, zalim bir diktatörden kaçarken nefes kesici bir kovalamacaya atılır.",
    poster: "assets/images/poster-madmax.jpg",
    featured: false,
    popular: true
  },
  {
    id: 11,
    type: "Film",
    title: "Esaretin Bedeli",
    year: 1994,
    genre: "Dram",
    rating: 9.3,
    director: "Frank Darabont",
    cast: "Tim Robbins, Morgan Freeman, Bob Gunton",
    description:
      "İşlemediği bir suçtan ömür boyu hapse mahkum edilen bankacı Andy Dufresne'in, Shawshank Hapishanesi'nde umut ve dostlukla örülü hayatta kalma öyküsü.",
    poster: "assets/images/poster-shawshank.jpg",
    featured: true,
    popular: true
  },
  {
    id: 12,
    type: "Film",
    title: "Matrix",
    year: 1999,
    genre: "Bilim Kurgu",
    rating: 8.7,
    director: "Lana Wachowski, Lilly Wachowski",
    cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    description:
      "Bilgisayar programcısı Neo, yaşadığı dünyanın makineler tarafından oluşturulmuş dev bir simülasyon olduğunu keşfeder ve insanlığın kurtuluş mücadelesine katılır.",
    poster: "assets/images/poster-matrix.jpg",
    featured: true,
    popular: false
  },
  {
    id: 13,
    type: "Film",
    title: "Yüzüklerin Efendisi: Yüzük Kardeşliği",
    year: 2001,
    genre: "Macera",
    rating: 8.9,
    director: "Peter Jackson",
    cast: "Elijah Wood, Ian McKellen, Viggo Mortensen",
    description:
      "Genç hobbit Frodo Baggins, Orta Dünya'yı karanlığa boğabilecek Tek Yüzük'ü yok etmek için farklı ırklardan oluşan bir kardeşlikle tehlikeli bir yolculuğa çıkar.",
    poster: "assets/images/poster-lotr.jpg",
    featured: true,
    popular: true
  },
  {
    id: 14,
    type: "Film",
    title: "Ruhların Kaçışı",
    year: 2001,
    genre: "Animasyon",
    rating: 8.6,
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    description:
      "Küçük Chihiro, ailesiyle birlikte kendini ruhların ve büyülü varlıkların yaşadığı gizemli bir dünyada bulur; anne babasını kurtarmak için cesaretini toplamalıdır.",
    poster: "assets/images/poster-spirited-away.jpg",
    featured: true,
    popular: false
  },
  {
    id: 15,
    type: "Film",
    title: "Yedi",
    year: 1995,
    genre: "Gerilim",
    rating: 8.6,
    director: "David Fincher",
    cast: "Brad Pitt, Morgan Freeman, Kevin Spacey",
    description:
      "Emekliliğine günler kalan deneyimli dedektif Somerset ve yeni ortağı Mills, yedi ölümcül günahı temel alan zeki bir seri katilin izini sürer.",
    poster: "assets/images/poster-se7en.jpg",
    featured: false,
    popular: true
  },
  {
    id: 16,
    type: "Film",
    title: "John Wick",
    year: 2014,
    genre: "Aksiyon",
    rating: 7.4,
    director: "Chad Stahelski",
    cast: "Keanu Reeves, Michael Nyqvist, Alfie Allen",
    description:
      "Eşinin ölümünün ardından huzurlu bir hayat sürmeye çalışan eski kiralık katil John Wick, evine yapılan saldırı sonrası yeraltı dünyasına geri döner.",
    poster: "assets/images/poster-john-wick.jpg",
    featured: false,
    popular: true
  },
  {
    id: 17,
    type: "Film",
    title: "Forrest Gump",
    year: 1994,
    genre: "Dram",
    rating: 8.8,
    director: "Robert Zemeckis",
    cast: "Tom Hanks, Robin Wright, Gary Sinise",
    description:
      "Saf kalpli Forrest Gump, Amerikan tarihinin en önemli olaylarına farkında olmadan tanıklık ederken hayatının aşkı Jenny'ye olan bağlılığından hiç vazgeçmez.",
    poster: "assets/images/poster-forrest-gump.jpg",
    featured: false,
    popular: true
  },
  {
    id: 18,
    type: "Film",
    title: "Zindan Adası",
    year: 2010,
    genre: "Gerilim",
    rating: 8.2,
    director: "Martin Scorsese",
    cast: "Leonardo DiCaprio, Mark Ruffalo, Ben Kingsley",
    description:
      "ABD polisi Teddy Daniels, bir akıl hastanesinden kaybolan hastayı araştırmak üzere gittiği izole adada kendi geçmişiyle ve karanlık sırlarla yüzleşir.",
    poster: "assets/images/poster-shutter-island.jpg",
    featured: true,
    popular: false
  },
  {
    id: 19,
    type: "Film",
    title: "WALL-E",
    year: 2008,
    genre: "Animasyon",
    rating: 8.4,
    director: "Andrew Stanton",
    cast: "Ben Burtt, Elissa Knight, Jeff Garlin",
    description:
      "İnsanların terk ettiği dünyada tek başına çöp toplayan küçük robot WALL-E, keşif robotu EVE ile tanışınca galaksiler arası bir maceraya atılır.",
    poster: "assets/images/poster-walle.jpg",
    featured: false,
    popular: true
  },
  {
    id: 20,
    type: "Film",
    title: "Karayip Korsanları: Siyah İnci'nin Laneti",
    year: 2003,
    genre: "Macera",
    rating: 8.1,
    director: "Gore Verbinski",
    cast: "Johnny Depp, Geoffrey Rush, Orlando Bloom",
    description:
      "Eksantrik korsan Kaptan Jack Sparrow, lanetli mürettebatıyla ünlü Siyah İnci gemisini geri almak ve valinin kızını kurtarmak için maceraya atılır.",
    poster: "assets/images/poster-pirates.jpg",
    featured: false,
    popular: true
  },
  {
    id: 21,
    type: "Film",
    title: "Ucuz Roman",
    year: 1994,
    genre: "Gerilim",
    rating: 8.9,
    director: "Quentin Tarantino",
    cast: "John Travolta, Uma Thurman, Samuel L. Jackson",
    description:
      "Los Angeles yeraltı dünyasında iki tetikçi, bir boksör, bir gangster ve eşinin kesişen sıra dışı hikayeleri.",
    poster: "assets/images/poster-pulp-fiction.jpg",
    featured: true,
    popular: false
  },
  {
    id: 22,
    type: "Film",
    title: "Baba",
    year: 1972,
    genre: "Dram",
    rating: 9.2,
    director: "Francis Ford Coppola",
    cast: "Marlon Brando, Al Pacino, James Caan",
    description:
      "New York'un en güçlü mafya ailelerinden Corleone ailesinin lideri Vito Corleone'nin güç devri ve oğlu Michael'ın dönüşüm öyküsü.",
    poster: "assets/images/poster-godfather.jpg",
    featured: true,
    popular: true
  },
  {
    id: 23,
    type: "Film",
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Aksiyon",
    rating: 8.4,
    director: "Anthony Russo, Joe Russo",
    cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson",
    description:
      "Thanos'un evrenin yarısını yok etmesinin ardından hayatta kalan Yenilmezler, zamanı geri çevirmek için son bir umutla bir araya gelir.",
    poster: "assets/images/poster-endgame.jpg",
    featured: false,
    popular: true
  },
  {
    id: 24,
    type: "Film",
    title: "Coco",
    year: 2017,
    genre: "Animasyon",
    rating: 8.4,
    director: "Lee Unkrich, Adrian Molina",
    cast: "Anthony Gonzalez, Gael García Bernal, Benjamin Bratt",
    description:
      "Müzisyen olma hayali kuran genç Miguel, Ölüler Diyarı'na yaptığı büyülü yolculukta ailesinin gizli geçmişini keşfeder.",
    poster: "assets/images/poster-coco.jpg",
    featured: false,
    popular: true
  },
  {
    id: 25,
    type: "Dizi",
    title: "Breaking Bad",
    year: 2008,
    genre: "Dram",
    rating: 9.5,
    director: "Vince Gilligan",
    cast: "Bryan Cranston, Aaron Paul, Anna Gunn",
    description:
      "Akciğer kanseri teşhisi konulan lise kimya öğretmeni Walter White, ailesine maddi güvence bırakmak için eski öğrencisiyle tehlikeli bir suç dünyasına adım atar.",
    poster: "assets/images/poster-breaking-bad.jpg",
    featured: true,
    popular: true
  },
  {
    id: 26,
    type: "Dizi",
    title: "Stranger Things",
    year: 2016,
    genre: "Bilim Kurgu",
    rating: 8.7,
    director: "Matt Duffer, Ross Duffer",
    cast: "Millie Bobby Brown, Finn Wolfhard, David Harbour",
    description:
      "1980'lerde küçük bir kasabada bir çocuğun gizemli şekilde kaybolması, doğaüstü güçler ve paralel bir boyutla ilgili karanlık sırları ortaya çıkarır.",
    poster: "assets/images/poster-stranger-things.jpg",
    featured: true,
    popular: true
  },
  {
    id: 27,
    type: "Dizi",
    title: "Game of Thrones",
    year: 2011,
    genre: "Macera",
    rating: 9.2,
    director: "David Benioff, D.B. Weiss",
    cast: "Emilia Clarke, Kit Harington, Peter Dinklage",
    description:
      "Yedi Krallık'ın Demir Tahtı'nı ele geçirmek için soylu aileler arasında yaşanan entrikalar ve kuzeyden yaklaşan kadim tehlike.",
    poster: "assets/images/poster-got.jpg",
    featured: true,
    popular: true
  },
  {
    id: 28,
    type: "Dizi",
    title: "Dark",
    year: 2017,
    genre: "Bilim Kurgu",
    rating: 8.7,
    director: "Baran bo Odar, Jantje Friese",
    cast: "Louis Hofmann, Lisa Vicari, Andreas Pietschmann",
    description:
      "Almanya'nın Winden kasabasında iki çocuğun kaybolması, dört ailenin nesiller boyunca süren zaman yolculuğu sırlarını açığa çıkarır.",
    poster: "assets/images/poster-dark.jpg",
    featured: true,
    popular: false
  },
  {
    id: 29,
    type: "Dizi",
    title: "Chernobyl",
    year: 2019,
    genre: "Dram",
    rating: 9.3,
    director: "Craig Mazin",
    cast: "Jared Harris, Stellan Skarsgård, Emily Watson",
    description:
      "1986 yılında Çernobil Nükleer Santrali'nde yaşanan tarihin en büyük felaketlerinden birini ve gerçeği ortaya çıkarmaya çalışan bilim insanlarını konu alır.",
    poster: "assets/images/poster-chernobyl.jpg",
    featured: true,
    popular: false
  },
  {
    id: 30,
    type: "Dizi",
    title: "The Last of Us",
    year: 2023,
    genre: "Macera",
    rating: 8.7,
    director: "Craig Mazin, Neil Druckmann",
    cast: "Pedro Pascal, Bella Ramsey, Gabriel Luna",
    description:
      "Küresel bir salgının yıktığı Amerika'da Joel, insanlığın son umudu olabilecek genç Ellie'yi kıtanın bir ucundan diğerine ulaştırmak zorundadır.",
    poster: "assets/images/poster-tlou.jpg",
    featured: false,
    popular: true
  },
  {
    id: 31,
    type: "Dizi",
    title: "Sherlock",
    year: 2010,
    genre: "Gerilim",
    rating: 9.1,
    director: "Mark Gatiss, Steven Moffat",
    cast: "Benedict Cumberbatch, Martin Freeman, Andrew Scott",
    description:
      "Modern Londra'da zekası ve gözlem yeteneğiyle öne çıkan dedektif Sherlock Holmes ile ortağı Dr. Watson'ın karmaşık suçları çözme macerası.",
    poster: "assets/images/poster-sherlock.jpg",
    featured: false,
    popular: true
  },
  {
    id: 32,
    type: "Dizi",
    title: "Arcane",
    year: 2021,
    genre: "Animasyon",
    rating: 9.0,
    director: "Christian Linke, Alex Yee",
    cast: "Hailee Steinfeld, Ella Purnell, Kevin Alejandro",
    description:
      "Zengin Piltover ile yeraltı şehri Zaun arasındaki gerilim tırmanırken, iki kız kardeş Vi ve Jinx karşıt saflarda hayatta kalma mücadelesi verir.",
    poster: "assets/images/poster-arcane.jpg",
    featured: true,
    popular: true
  },
  {
    id: 33,
    type: "Dizi",
    title: "Peaky Blinders",
    year: 2013,
    genre: "Dram",
    rating: 8.8,
    director: "Steven Knight",
    cast: "Cillian Murphy, Paul Anderson, Helen McCrory",
    description:
      "I. Dünya Savaşı sonrası Birmingham'da Tommy Shelby liderliğindeki Peaky Blinders çetesinin güç ve imparatorluk kurma mücadelesi.",
    poster: "assets/images/poster-peaky-blinders.jpg",
    featured: false,
    popular: true
  },
  {
    id: 34,
    type: "Dizi",
    title: "The Boys",
    year: 2019,
    genre: "Aksiyon",
    rating: 8.7,
    director: "Eric Kripke",
    cast: "Karl Urban, Jack Quaid, Antony Starr",
    description:
      "Süper güçlerini kişisel çıkarları için kullanan yozlaşmış kahramanlara karşı sıradan insanlardan oluşan bir ekibin amansız mücadelesi.",
    poster: "assets/images/poster-the-boys.jpg",
    featured: false,
    popular: true
  },
  {
    id: 35,
    type: "Dizi",
    title: "Severance",
    year: 2022,
    genre: "Gerilim",
    rating: 8.7,
    director: "Dan Erickson",
    cast: "Adam Scott, Zach Cherry, Britt Lower",
    description:
      "Çalışanların iş ve özel yaşam anılarını cerrahi bir işlemle birbirinden ayıran gizemli Lumon şirketinde gerçekler yavaş yavaş gün yüzüne çıkar.",
    poster: "assets/images/poster-severance.jpg",
    featured: true,
    popular: false
  },
  {
    id: 36,
    type: "Dizi",
    title: "The Mandalorian",
    year: 2019,
    genre: "Bilim Kurgu",
    rating: 8.6,
    director: "Jon Favreau",
    cast: "Pedro Pascal, Carl Weathers, Giancarlo Esposito",
    description:
      "Galaksinin uzak köşelerinde yalnız bir ödül avcısı, gizemli ve güç sahibi küçük bir çocuğu korumak için tehlikeli bir yolculuğa çıkar.",
    poster: "assets/images/poster-mandalorian.jpg",
    featured: false,
    popular: true
  },
  {
    id: 37,
    type: "Film",
    title: "Büyük Budapeşte Oteli",
    year: 2014,
    genre: "Komedi",
    rating: 8.1,
    director: "Wes Anderson",
    cast: "Ralph Fiennes, F. Murray Abraham, Tony Revolori",
    description:
      "İki dünya savaşı arasındaki dönemde, Avrupa'nın ünlü bir dağ otelinin eksantrik kapı görevlisi Gustave H. ile sadık komi Zero'nun eğlenceli maceraları.",
    poster: "assets/images/poster-budapest.jpg",
    featured: true,
    popular: false
  },
  {
    id: 38,
    type: "Dizi",
    title: "The Office",
    year: 2005,
    genre: "Komedi",
    rating: 9.0,
    director: "Greg Daniels",
    cast: "Steve Carell, John Krasinski, Jenna Fischer",
    description:
      "Dunder Mifflin kağıt şirketinin Scranton şubesinde, kendini çok komik sanan bölge müdürü Michael Scott ve çalışanlarının günlük ofis maceraları.",
    poster: "assets/images/poster-the-office.jpg",
    featured: false,
    popular: true
  },
  {
    id: 39,
    type: "Film",
    title: "Cinnet",
    year: 1980,
    genre: "Korku",
    rating: 8.4,
    director: "Stanley Kubrick",
    cast: "Jack Nicholson, Shelley Duvall, Danny Lloyd",
    description:
      "Kış sezonunda kapalı olan izole Overlook Oteli'ne bakıcı olarak yerleşen yazar Jack Torrance, oteldeki karanlık güçlerin etkisiyle akıl sağlığını yitirmeye başlar.",
    poster: "assets/images/poster-shining.jpg",
    featured: true,
    popular: false
  },
  {
    id: 40,
    type: "Film",
    title: "Kapan",
    year: 2017,
    genre: "Korku",
    rating: 7.8,
    director: "Jordan Peele",
    cast: "Daniel Kaluuya, Allison Williams, Bradley Whitford",
    description:
      "Kız arkadaşının ailesiyle tanışmak üzere şehir dışındaki malikaneye giden Chris, görünüşte sıcak olan bu davetin ardında tüyler ürpertici bir sır saklı olduğunu keşfeder.",
    poster: "assets/images/poster-get-out.jpg",
    featured: false,
    popular: true
  },
  {
    id: 41,
    type: "Dizi",
    title: "The Sopranos",
    year: 1999,
    genre: "Suç",
    rating: 9.2,
    director: "David Chase",
    cast: "James Gandolfini, Lorraine Bracco, Edie Falco",
    description:
      "New Jersey'nin güçlü mafya lideri Tony Soprano, hem suç imparatorluğunu hem de aile hayatını yönetmeye çalışırken yaşadığı panik ataklar nedeniyle terapiye başlar.",
    poster: "assets/images/poster-sopranos.jpg",
    featured: true,
    popular: false
  },
  {
    id: 42,
    type: "Film",
    title: "Sıkı Dostlar",
    year: 1990,
    genre: "Suç",
    rating: 8.7,
    director: "Martin Scorsese",
    cast: "Robert De Niro, Ray Liotta, Joe Pesci",
    description:
      "Gençliğinden itibaren mafya dünyasının içinde büyüyen Henry Hill'in, yükselişi, lüks yaşamı ve ihanete uzanan gerçek hayat hikayesi.",
    poster: "assets/images/poster-goodfellas.jpg",
    featured: false,
    popular: true
  },
  {
    id: 43,
    type: "Film",
    title: "Aşıklar Şehri",
    year: 2016,
    genre: "Romantik",
    rating: 8.0,
    director: "Damien Chazelle",
    cast: "Ryan Gosling, Emma Stone, John Legend",
    description:
      "Los Angeles'ta hayallerinin peşinden koşan bir caz piyanisti ile genç bir oyuncunun tutkulu aşkı ve kariyer seçimleri arasındaki dokunaklı öyküsü.",
    poster: "assets/images/poster-lalaland.jpg",
    featured: true,
    popular: true
  },
  {
    id: 44,
    type: "Film",
    title: "Sil Baştan",
    year: 2004,
    genre: "Romantik",
    rating: 8.3,
    director: "Michel Gondry",
    cast: "Jim Carrey, Kate Winslet, Kirsten Dunst",
    description:
      "Ayrılığın acısını unutmak için eski sevgilisine ait tüm anıları sildiren Joel, işlem sırasında anılarını kaybetmek istemediğini fark eder.",
    poster: "assets/images/poster-eternal-sunshine.jpg",
    featured: false,
    popular: false
  },
  {
    id: 45,
    type: "Film",
    title: "Harry Potter ve Azkaban Tutsağı",
    year: 2004,
    genre: "Fantastik",
    rating: 7.9,
    director: "Alfonso Cuarón",
    cast: "Daniel Radcliffe, Emma Watson, Rupert Grint",
    description:
      "Hogwarts'taki üçüncü yılında Harry Potter, Azkaban hapishanesinden kaçan tehlikeli büyücü Sirius Black'in geçmişiyle ilgili büyük sırrı öğrenir.",
    poster: "assets/images/poster-harry-potter.jpg",
    featured: true,
    popular: true
  },
  {
    id: 46,
    type: "Dizi",
    title: "The Witcher",
    year: 2019,
    genre: "Fantastik",
    rating: 8.0,
    director: "Lauren Schmidt Hissrich",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan",
    description:
      "Mutant canavar avcısı Rivialı Geralt, kaderinin güçlü bir büyücü ve tehlikeli bir sır taşıyan genç prenses Ciri ile kesiştiği Kıta'da yolunu bulmaya çalışır.",
    poster: "assets/images/poster-witcher.jpg",
    featured: false,
    popular: true
  },
  {
    id: 47,
    type: "Dizi",
    title: "Planet Earth II",
    year: 2016,
    genre: "Belgesel",
    rating: 9.5,
    director: "David Attenborough",
    cast: "David Attenborough",
    description:
      "Adalardan dağlara, çöllerden şehirlere kadar gezegenimizin farklı yaşam alanlarındaki vahşi doğayı nefes kesici görüntülerle ekrana taşır.",
    poster: "assets/images/poster-planet-earth.jpg",
    featured: true,
    popular: false
  },
  {
    id: 48,
    type: "Film",
    title: "Free Solo",
    year: 2018,
    genre: "Belgesel",
    rating: 8.1,
    director: "Elizabeth Chai Vasarhelyi, Jimmy Chin",
    cast: "Alex Honnold, Tommy Caldwell, Jimmy Chin",
    description:
      "Ünlü kaya tırmanışçısı Alex Honnold'un, Yosemite'deki 900 metrelik El Capitan kayalığına hiçbir ip veya güvenlik ekipmanı olmadan tırmanma mücadelesi.",
    poster: "assets/images/poster-free-solo.jpg",
    featured: false,
    popular: true
  }
];

// LocalStorage anahtar adı
const FAVORITES_STORAGE_KEY = "cinelist_favorites";

/**
 * LocalStorage'dan favori içerik ID listesini okur.
 * @returns {number[]} Favori ID dizisi
 */
function getFavoriteIds() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Favoriler okunurken hata oluştu:", error);
    return [];
  }
}

/**
 * Favori ID listesini LocalStorage'a kaydeder.
 * @param {number[]} ids
 */
function saveFavoriteIds(ids) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

/**
 * Bir yapımın favorilerde olup olmadığını kontrol eder.
 * @param {number} movieId
 * @returns {boolean}
 */
function isFavorite(movieId) {
  return getFavoriteIds().includes(movieId);
}

/**
 * Bir yapımı favorilere ekler veya favorilerden çıkarır.
 * @param {number} movieId
 * @returns {boolean} İşlem sonrası favori durumu
 */
function toggleFavorite(movieId) {
  const favorites = getFavoriteIds();
  const index = favorites.indexOf(movieId);
  let added = false;

  if (index === -1) {
    favorites.push(movieId);
    added = true;
  } else {
    favorites.splice(index, 1);
    added = false;
  }

  saveFavoriteIds(favorites);
  updateFavoriteBadge();
  return added;
}

/**
 * Üst menüdeki favori sayısı rozetini günceller.
 */
function updateFavoriteBadge() {
  const badge = document.getElementById("fav-count-badge");
  if (!badge) return;
  const count = getFavoriteIds().length;
  badge.textContent = String(count);
}

// Yorumlar için LocalStorage anahtarı
const REVIEWS_STORAGE_KEY = "cinelist_reviews";

// Film ve dizilere özel demo yorum verileri
const DEMO_REVIEWS = {
  1: [
    { author: "Emre Kaya", rating: 5, date: "12 Kasım 2026", text: "Görsel efektleri, Hans Zimmer müzikleri ve baba-kız bağıyla defalarca izlenecek bir başyapıt." },
    { author: "Zeynep Demir", rating: 5, date: "3 Aralık 2026", text: "Kara delik sahneleri ve zaman kavramını işleyişi gerçekten büyüleyici." }
  ],
  2: [
    { author: "Mert Aydın", rating: 5, date: "18 Kasım 2026", text: "Katmanlı kurgusu ve son sahnesiyle bitse de üzerine düşündüren harika bir bilim kurgu." },
    { author: "Selin Yılmaz", rating: 4, date: "1 Aralık 2026", text: "İlk izlemede dikkat gerektiriyor ama temposu bir an bile düşmüyor." }
  ],
  3: [
    { author: "Burak Şahin", rating: 5, date: "20 Kasım 2026", text: "Heath Ledger'ın Joker performansı sinema tarihinin en iyilerinden biri." },
    { author: "Elif Koç", rating: 5, date: "4 Aralık 2026", text: "Sadece bir süper kahraman filmi değil, çok güçlü bir suç ve gerilim filmi." }
  ],
  4: [
    { author: "Deniz Arslan", rating: 5, date: "15 Kasım 2026", text: "Sınıf farkını bu kadar zekice ve sürprizlerle anlatan başka bir film az bulunur." },
    { author: "Caner Öz", rating: 4, date: "28 Kasım 2026", text: "İkinci yarıdaki gerilim tırmanışı koltuğa kilitliyor." }
  ],
  25: [
    { author: "Kaan Aksoy", rating: 5, date: "10 Kasım 2026", text: "Walter White'ın dönüşümü dizi tarihinin en iyi karakter gelişimidir. Her sezonu ayrı efsane." },
    { author: "Sude Çelik", rating: 5, date: "2 Aralık 2026", text: "Final bölümüyle beklentiyi sonuna kadar karşılayan kusursuz bir dizi." }
  ],
  26: [
    { author: "Ece Yıldız", rating: 5, date: "19 Kasım 2026", text: "80'ler atmosferi, müzikleri ve arkadaşlık temasıyla izlemesi çok keyifli bir dizi." },
    { author: "Oğuzhan Tekin", rating: 4, date: "5 Aralık 2026", text: "İlk sezonun gizemi ve gerilimi harikaydı, yeni bölümleri merakla bekliyoruz." }
  ],
  27: [
    { author: "Tarık Güneş", rating: 5, date: "14 Kasım 2026", text: "Politik entrikaları ve devasa dünyasıyla epik fantezi türünün zirvesi." },
    { author: "İrem Polat", rating: 4, date: "29 Kasım 2026", text: "Karakter çeşitliliği ve beklenmedik olay örgüleriyle unutulmaz bir seri." }
  ],
  28: [
    { author: "Alperen Kurt", rating: 5, date: "22 Kasım 2026", text: "Zaman yolculuğu kurgusu en tutarlı ve en kafa yorucu dizilerden biri. Not alarak izledim!" },
    { author: "Nisa Erdoğan", rating: 5, date: "3 Aralık 2026", text: "Atmosferi, müzikleri ve gizemi ilk dakikadan içine çekiyor." }
  ],
  29: [
    { author: "Hakan Bulut", rating: 5, date: "11 Kasım 2026", text: "Gerilim, tarih ve insanlık dramını bu kadar gerçekçi aktaran mini dizi çok nadir." },
    { author: "Melis Karaca", rating: 5, date: "1 Aralık 2026", text: "Oyunculuklar ve dönem atmosferi tüyler ürpertici derecede başarılı." }
  ],
  32: [
    { author: "Bora Yüksel", rating: 5, date: "16 Kasım 2026", text: "Animasyon kalitesi adeta bir tablo gibi, hikayesi de en az görselliği kadar güçlü." },
    { author: "Yağmur Tan", rating: 5, date: "4 Aralık 2026", text: "Oyunu bilmeseniz bile karakterlere ve dramına hemen bağlanıyorsunuz." }
  ],
  38: [
    { author: "Cemre Tunç", rating: 5, date: "21 Kasım 2026", text: "Günün stresini atmak için açıp defalarca izlediğim en komik dizi." },
    { author: "Umut Sarı", rating: 5, date: "2 Aralık 2026", text: "Michael Scott ve ekibinin doğallığı her bölümü ayrı bir klasik yapıyor." }
  ],
  43: [
    { author: "Defne Öztürk", rating: 5, date: "25 Kasım 2026", text: "Renk paleti, müzikleri ve duygusal finaliyle kalbe dokunan harika bir müzikal." },
    { author: "Berkay Işık", rating: 4, date: "5 Aralık 2026", text: "Emma Stone ve Ryan Gosling'in uyumu filmi çok özel kılıyor." }
  ]
};

/**
 * Belirli bir film veya dizi için demo + kullanıcı yorumlarını döndürür.
 * @param {number} movieId
 * @returns {Array<{author: string, rating: number, date: string, text: string}>}
 */
function getReviewsForMovie(movieId) {
  const movie = MOVIES.find((item) => item.id === movieId);

  // Özel demo yorumu yoksa yapımın türüne ve tipine göre otomatik demo yorum üret
  let baseReviews = DEMO_REVIEWS[movieId];
  if (!baseReviews && movie) {
    if (movie.type === "Dizi") {
      baseReviews = [
        {
          author: "Sinema Tutkunu",
          rating: 5,
          date: "24 Kasım 2026",
          text: `${movie.title}, ${movie.genre.toLowerCase()} türündeki en sürükleyici dizilerden biri. Bölümler su gibi akıyor.`
        },
        {
          author: "Dizi Rehberi",
          rating: 4,
          date: "2 Aralık 2026",
          text: `${movie.cast.split(",")[0]} performansı ve atmosferi gerçekten çok başarılı.`
        }
      ];
    } else {
      baseReviews = [
        {
          author: "Film Eleştirmeni",
          rating: 5,
          date: "23 Kasım 2026",
          text: `${movie.director} imzalı ${movie.title}, ${movie.genre.toLowerCase()} sevenlerin mutlaka izlemesi gereken bir yapım.`
        },
        {
          author: "Kaan Demir",
          rating: 4,
          date: "1 Aralık 2026",
          text: `${movie.year} yapımı olmasına rağmen hala ilk günkü etkisini koruyor. Tavsiye ederim.`
        }
      ];
    }
  }

  let userReviewsMap = {};
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw) {
      userReviewsMap = JSON.parse(raw) || {};
    }
  } catch (error) {
    console.error("Yorumlar okunurken hata oluştu:", error);
  }

  const userReviews = Array.isArray(userReviewsMap[movieId]) ? userReviewsMap[movieId] : [];
  return [...userReviews, ...(baseReviews || [])];
}

/**
 * Yeni kullanıcı yorumunu LocalStorage'a kaydeder.
 * @param {number} movieId
 * @param {{author: string, rating: number, date: string, text: string}} review
 */
function addReviewForMovie(movieId, review) {
  let userReviewsMap = {};
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw) {
      userReviewsMap = JSON.parse(raw) || {};
    }
  } catch (error) {
    userReviewsMap = {};
  }

  if (!Array.isArray(userReviewsMap[movieId])) {
    userReviewsMap[movieId] = [];
  }

  userReviewsMap[movieId].unshift(review);
  localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userReviewsMap));
}
