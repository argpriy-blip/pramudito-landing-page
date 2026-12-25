/* ==========================================================================
   site-data.js — satu-satunya sumber data yang dapat diedit
   --------------------------------------------------------------------------
   Semua teks, tautan internal, status kontak, dan data contoh situs berada
   di objek window.SITE_DATA di bawah. Halaman HTML hanya menyediakan
   kerangka; main.js merender header, isi halaman, dan footer dari data ini.

   Aturan editing:
   1. Jangan menambahkan nomor telepon, email, nama klien, hasil proyek,
      atau kredensial yang belum diverifikasi. Biarkan nilainya kosong.
   2. contact.whatsappUrl HARUS berupa tautan resmi https://... Lengkapi
      hanya setelah pemilik situs memberikan tautan WhatsApp/chatbot resmi.
      Selama kosong, tombol kontak sengaja dinonaktifkan.
   3. preview.* adalah penanda konten contoh. Jangan hapus label pratinjau
      selama profil dan proyek belum berisi data asli.
   4. Nilai kosong ('') pada email/lokasi akan dirender sebagai
      "Belum diisi"; tidak ada data pengganti yang dibuat.
   5. Setiap halaman memakai pages.<kunci> yang sesuai dengan
      data-page pada body HTML: index, tentang, fokus, proyek, kontak.
   ========================================================================== */

window.SITE_DATA = {
  brand: {
    name: 'Pramudito',
    initial: 'P',
    role: 'Pengusaha Properti, Tanah, dan Lahan Bawang Merah',
    domain: 'pramudito.id',
    tagline: 'Mengenal usaha Pramudito di properti, tanah, dan lahan bawang merah.',
  },

  assets: {
    // Gambar disimpan di browser ini setelah diunggah lewat dashboard lokal.
    logoImage: '',
    profileImage: '',
    projectImages: ['', '', ''],
  },

  navCta: {
    label: 'Hubungi',
    href: 'kontak.html#hubungi',
  },

  nav: [
    { id: 'index', label: 'Beranda', href: 'index.html' },
    { id: 'tentang', label: 'Tentang', href: 'tentang.html' },
    { id: 'fokus', label: 'Bidang Usaha', href: 'fokus.html' },
    { id: 'proyek', label: 'Kegiatan Usaha', href: 'proyek.html' },
    { id: 'kontak', label: 'Kontak', href: 'kontak.html' },
  ],

  preview: {
    label: 'Pratinjau situs',
    short: 'Pratinjau',
    banner:
      'Detail profil, lokasi usaha, foto, dan kontak masih menunggu konfirmasi.',
    imageNote:
      'Foto ilustrasi untuk pratinjau situs.',
  },

  contact: {
    // Isi hanya dengan tautan resmi, mis. 'https://wa.me/...' dari pemilik situs.
    whatsappUrl: '',
    email: '',
    location: '',
    note: 'Informasi kontak resmi akan ditampilkan setelah kanalnya dikonfirmasi.',
    channelNote:
      'Informasi kontak akan ditampilkan setelah kanal resmi dikonfirmasi.',
  },

  ui: {
    mainNav: 'Navigasi utama',
    footerNav: 'Navigasi footer',
    menuOpen: 'Buka menu',
    menuClose: 'Tutup menu',
    footerPages: 'Halaman',
    footerContact: 'Status kontak',
    principles: 'Pilar konten',
    principlesEyebrow: 'Konten Pramudito',
    principlesBadge: 'Pilar konten',
    credentialEyebrow: 'Informasi profesional',
    projectMeta: {
      location: 'Lokasi',
      year: 'Tahun',
      result: 'Hasil',
    },
    channels: {
      whatsapp: 'WhatsApp',
      email: 'Email',
      location: 'Lokasi',
    },
    channelAvailable: 'Tautan resmi tersedia',
    channelMissing: 'Belum diisi',
    channelUnconfigured: 'Belum dikonfigurasi',
  },

  principles: [
    {
      title: 'Cara Pramudito',
      text: 'Cerita, pengalaman, dan sudut pandang Pramudito dalam menjalankan usaha.',
    },
    {
      title: 'Mengenal Aset',
      text: 'Informasi tentang properti dan tanah yang menjadi bagian dari bidang usahanya.',
    },
    {
      title: 'Catatan dari Lahan',
      text: 'Perjalanan pengembangan lahan bawang merah dan proses yang terjadi di lapangan.',
    },
    {
      title: 'Di Balik Usaha',
      text: 'Aktivitas dan perkembangan usaha yang dapat dibagikan berdasarkan kondisi nyata.',
    },
  ],

  focusAreas: [
    {
      id: 'hunian',
      title: 'Properti',
      summary:
        'Bidang usaha jual-beli properti yang dijalankan Pramudito. Jenis properti dan wilayah usaha akan ditambahkan setelah dikonfirmasi.',
      questions: [
        'Jenis properti apa yang sedang dicari atau ingin diketahui?',
        'Lokasi dan informasi apa yang perlu diketahui sebelum membahas properti?',
        'Apa saja yang perlu diperiksa sebelum mengambil keputusan?',
      ],
    },
    {
      id: 'komersial',
      title: 'Tanah',
      summary:
        'Bidang usaha jual-beli tanah yang dijalankan Pramudito. Ketersediaan, lokasi, dan detail lahan akan dicantumkan setelah dikonfirmasi.',
      questions: [
        'Untuk kebutuhan apa tanah tersebut akan digunakan?',
        'Informasi kondisi dan akses apa yang perlu diperiksa?',
        'Detail dan syarat apa yang perlu dikonfirmasi sebelum melangkah?',
      ],
    },
    {
      id: 'transisi',
      title: 'Lahan Bawang Merah',
      summary:
        'Pengembangan lahan untuk penanaman bawang merah dalam skala besar. Perkembangan dan detail kegiatannya akan dibagikan berdasarkan kondisi nyata.',
      questions: [
        'Bagaimana tahap pengembangan lahan saat ini?',
        'Apa saja proses yang sedang berjalan di lahan?',
        'Tantangan apa yang muncul selama proses pengembangan?',
      ],
    },
  ],

  workflow: [
    {
      title: 'Kenali bidang usaha',
      text: 'Mulai dari properti, tanah, atau pengembangan lahan bawang merah.',
    },
    {
      title: 'Ikuti prosesnya',
      text: 'Lihat cerita dan perkembangan yang dibagikan dari kegiatan usaha.',
    },
    {
      title: 'Tanyakan lebih lanjut',
      text: 'Gunakan kanal kontak resmi setelah informasi kontak Pramudito tersedia.',
    },
  ],

  limits: [
    'Tidak menjanjikan hasil, keuntungan, atau kepastian nilai properti.',
    'Tidak menampilkan nama klien atau detail proyek tanpa izin.',
    'Tidak menggantikan pemeriksaan legal, teknis, atau finansial yang independen.',
  ],

  projects: [
    {
      id: 'contoh-01',
      title: 'Usaha Properti',
      category: 'Bidang usaha',
      summary:
        'Pramudito menjalankan usaha jual-beli properti. Jenis properti, wilayah, dan informasi penawaran belum dicantumkan karena belum dikonfirmasi.',
      location: '',
      year: '',
      result: '',
    },
    {
      id: 'contoh-02',
      title: 'Usaha Tanah',
      category: 'Bidang usaha',
      summary:
        'Pramudito menjalankan usaha jual-beli tanah. Detail lokasi, ketersediaan, dan informasi penawaran akan ditambahkan setelah dikonfirmasi.',
      location: '',
      year: '',
      result: '',
    },
    {
      id: 'contoh-03',
      title: 'Lahan Bawang Merah',
      category: 'Bidang usaha',
      summary:
        'Pramudito mengembangkan lahan untuk penanaman bawang merah dalam skala besar. Informasi lokasi dan perkembangan spesifik belum tersedia.',
      location: '',
      year: '',
      result: '',
    },
  ],

  sharedCta: {
    eyebrow: 'Kontak',
    title: 'Kenali bidang usaha Pramudito.',
    text: 'Lihat informasi usaha yang tersedia atau hubungi Pramudito melalui kanal resmi setelah informasinya dikonfirmasi.',
    label: 'Lihat halaman kontak',
    href: 'kontak.html#hubungi',
  },

  footer: {
    note: 'Pratinjau situs. Detail profil, lokasi usaha, foto, dan kontak masih menunggu konfirmasi.',
    disclaimer:
      'Informasi di situs ini bersifat umum dan bukan pengganti pemeriksaan legal, teknis, atau finansial.',
  },

  pages: {
    index: {
      meta: {
        title: 'Pramudito — Properti, Tanah, dan Lahan Bawang Merah',
        description:
          'Kenali bidang usaha Pramudito di properti, tanah, dan pengembangan lahan bawang merah.',
      },
      hero: {
        eyebrow: 'Pramudito · Pengusaha',
        headline: 'Usaha Pramudito bergerak di',
        accent: 'properti, tanah, dan lahan bawang merah.',
        lead:
          'Pramudito menjalankan usaha jual-beli properti dan tanah, serta mengembangkan lahan untuk penanaman bawang merah skala besar. Kenali cerita dan perkembangan usahanya.',
        primary: {
          label: 'Kenali bidang usaha',
          href: 'fokus.html',
        },
        secondary: {
          label: 'Tentang Pramudito',
          href: 'tentang.html',
        },
        image: 'assets/hero-handshake.png',
        imageAlt:
          'Dua orang berjabat tangan di meja kerja dengan dokumen dan tablet.',
        caption:
          'Ilustrasi percakapan dan dokumen.',
      },
      statement: {
        eyebrow: 'Cara pandang',
        quote:
          'Mengenal sebuah usaha dimulai dari melihat prosesnya.',
        text:
          'Di Pramudito.id, pengunjung dapat mengenal bidang usaha properti, tanah, dan pengembangan lahan bawang merah.',
      },
      aboutTeaser: {
        eyebrow: 'Tentang',
        title: 'Mengenal Pramudito dan bidang usahanya.',
        paragraphs: [
          'Pramudito menjalankan usaha jual-beli properti dan tanah, serta mengembangkan lahan untuk penanaman bawang merah skala besar.',
          'Latar belakang pribadi, pengalaman, dan wilayah kegiatan usaha akan ditambahkan setelah informasinya dikonfirmasi.',
        ],
        linkLabel: 'Kenali Pramudito',
        linkHref: 'tentang.html',
        monogramNote: 'Foto profil belum ditambahkan.',
      },
      focusPreview: {
        eyebrow: 'Fokus',
        title: 'Tiga bidang usaha Pramudito.',
        lead:
          'Jelajahi usaha properti, tanah, dan pengembangan lahan bawang merah. Detail penawaran dan perkembangan spesifik akan ditambahkan setelah dikonfirmasi.',
        tag: 'Topik',
      },
      projectPreview: {
        eyebrow: 'Bidang usaha',
        title: 'Tiga bidang usaha Pramudito.',
        lead:
          'Jelajahi usaha properti, tanah, dan pengembangan lahan bawang merah. Informasi lokasi dan perkembangan spesifik akan ditambahkan setelah dikonfirmasi.',
        artLabel: 'Ilustrasi bidang usaha',
        linkLabel: 'Lihat bidang usaha',
        linkHref: 'proyek.html',
      },
    },

    tentang: {
      meta: {
        title: 'Tentang Pramudito — Profil dan Bidang Usaha',
        description:
          'Kenali Pramudito dan bidang usahanya di properti, tanah, dan pengembangan lahan bawang merah.',
      },
      hero: {
        eyebrow: 'Tentang',
        headline: 'Mengenal Pramudito dan usahanya.',
        lead:
          'Pramudito menjalankan usaha jual-beli properti dan tanah, serta mengembangkan lahan untuk penanaman bawang merah skala besar.',
      },
      profile: {
        title: 'Latar belakang',
        badge: 'Profil',
        paragraphs: [
          'Kegiatan usaha Pramudito mencakup jual-beli properti, jual-beli tanah, dan pengembangan lahan untuk penanaman bawang merah skala besar.',
          'Informasi di situs ini akan berfokus pada cerita, kegiatan, dan perkembangan usaha yang dapat dibagikan secara terbuka.',
          'Rincian pengalaman pribadi, wilayah usaha, dan pencapaian belum dicantumkan karena belum dikonfirmasi.',
        ],
        portraitNote: 'Foto profil belum ditambahkan.',
      },
      credential: {
        title: 'Informasi profil yang belum tersedia',
        body:
          'Detail biografi, pengalaman, wilayah usaha, dan informasi profesional belum dicantumkan karena belum dikonfirmasi.',
      },
      limitsTitle: 'Prinsip publikasi',
    },

    fokus: {
      meta: {
        title: 'Bidang Usaha — Pramudito',
        description:
          'Informasi bidang usaha Pramudito di properti, tanah, dan pengembangan lahan bawang merah.',
      },
      hero: {
        eyebrow: 'Fokus',
        headline: 'Tiga bidang usaha, satu profil Pramudito.',
        lead:
          'Tiga bidang usaha Pramudito adalah jual-beli properti, jual-beli tanah, dan pengembangan lahan untuk penanaman bawang merah skala besar.',
      },
      notice: {
        title: 'Tentang bidang usaha',
        body:
          'Informasi berikut menjelaskan bidang usaha yang sudah disampaikan, bukan janji hasil, penawaran tertentu, atau detail proyek yang belum dikonfirmasi.',
      },
      areas: {
        eyebrow: 'Tema',
        title: 'Bidang usaha',
        questionLabel: 'Pertanyaan awal',
        tag: 'Bahas',
      },
      workflow: {
        eyebrow: 'Alur',
        title: 'Cara mengikuti perkembangan usaha',
        lead: 'Informasi akan ditambahkan sesuai perkembangan kegiatan yang dapat dibagikan.',
      },
    },

    proyek: {
      meta: {
        title: 'Kegiatan Usaha — Pramudito',
        description:
          'Kenali bidang usaha Pramudito di properti, tanah, dan pengembangan lahan bawang merah.',
      },
      hero: {
        eyebrow: 'Bidang usaha',
        headline: 'Properti, tanah, dan lahan bawang merah.',
        lead:
          'Pramudito menjalankan usaha jual-beli properti dan tanah, serta mengembangkan lahan untuk penanaman bawang merah skala besar.',
      },
      notice: {
        title: 'Tentang informasi usaha',
        body:
          'Setiap kartu memperkenalkan satu bidang usaha. Informasi penawaran, lokasi, dan perkembangan belum ditampilkan karena detailnya belum dikonfirmasi.',
      },
      grid: {
        eyebrow: 'Bidang usaha',
        title: 'Tiga bidang usaha Pramudito',
        empty: 'Belum tersedia',
        resultEmpty: 'Belum tersedia',
        artLabel: 'Ilustrasi bidang usaha',
      },
      standards: {
        eyebrow: 'Publikasi',
        title: 'Informasi yang akan dicantumkan',
        items: [
          'Lokasi dan detail objek hanya ditampilkan setelah dikonfirmasi dan disetujui untuk publikasi.',
          'Angka dan perkembangan hanya dicantumkan berdasarkan informasi yang telah diperiksa.',
          'Foto dan dokumen hanya digunakan jika tersedia dan boleh dipublikasikan.',
        ],
      },
    },

    kontak: {
      meta: {
        title: 'Kontak — Pramudito',
        description:
          'Informasi untuk menghubungi Pramudito. Tautan WhatsApp resmi akan ditampilkan setelah dikonfirmasi.',
      },
      hero: {
        eyebrow: 'Kontak',
        headline: 'Mulai dari pertanyaan Anda.',
        lead:
          'Kanal komunikasi resmi Pramudito akan dicantumkan di halaman ini setelah dikonfirmasi.',
      },
      panel: {
        eyebrow: 'Hubungi',
        title: 'Kanal komunikasi',
        lead:
          'Tautan WhatsApp resmi belum ditambahkan. Tombol kontak akan aktif setelah tautan resmi dikonfirmasi.',
        disabledLabel: 'WhatsApp belum tersedia',
        ctaLabel: 'Hubungi via WhatsApp',
        sideTitle: 'Informasi kontak',
      },
      config: {
        title: 'Kanal WhatsApp belum tersedia',
        body:
          'Tautan WhatsApp resmi akan ditambahkan setelah dikonfirmasi. Pada pratinjau ini, halaman belum dapat mengirim pesan atau menerima data kontak.',
      },
      before: {
        title: 'Agar percakapan lebih terarah',
        items: [
          'Sampaikan kebutuhan atau tujuan Anda.',
          'Tambahkan lokasi umum dan tahap rencana, bila relevan.',
          'Hindari mengirim dokumen pribadi atau data keuangan melalui kanal publik.',
        ],
      },
    },
  },
};
