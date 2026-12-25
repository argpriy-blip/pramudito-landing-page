# Landing page Pramudito

Situs statis lima halaman untuk Pramudito. Arah visual mengikuti `assets/canva-template-reference.png`: latar netral terang, headline sans tebal hampir hitam, brand dan navigasi di bagian atas, hero dua kolom (teks di kiri, gambar berbingkai organik bergaris hitam tebal di kanan), CTA pill hitam, dan daftar kontak dengan penanda lingkaran. Di layar sempit, hero dan grid disusun vertikal.

Konten profil, fokus, proyek, dan kontak tetap berada di `site-data.js` dan masih ditandai sebagai pratinjau. Tidak ada nama, telepon, email, alamat, atau kredensial contoh dari gambar referensi yang dipakai.

## Jalankan di localhost

```sh
cd ~/Projects/pramudito-landing-page
python3 -m http.server 4173 --bind 127.0.0.1
```

Buka `http://localhost:4173`. Hentikan server dengan `Ctrl+C`.

## Halaman

- `index.html` — halaman pembuka
- `tentang.html` — profil
- `fokus.html` — tema fokus
- `proyek.html` — contoh tata letak proyek
- `kontak.html` — kanal kontak dan ajakan menghubungi

Semua halaman memakai satu stylesheet (`styles.css`) dan dirender oleh `main.js` dari `site-data.js`. Navigasi disembunyikan di balik tombol menu pada lebar 860px ke bawah; `main.js` menutupnya kembali pada 861px ke atas.

## Struktur

- `styles.css` — satu sistem visual terang yang menargetkan kelas hasil render `main.js`; tidak ada varian tema atau mode gelap.
- `main.js` — perender header, isi halaman, footer, dan perilaku menu.
- `site-data.js` — teks, menu, data contoh, kanal kontak, dan jalur gambar.
- `assets/` — gambar dan ikon. Ganti aset dengan file baru, lalu ubah jalur `pages.index.hero.image` di `site-data.js` bila nama atau lokasi file berubah.
- `dashboard.html`, `dashboard.css`, `dashboard.js` — dashboard lokal terpisah.
- `tests/` — tes kontrak dashboard dan regresi landing page.

Konten proyek dan fokus sengaja diberi label contoh. Ganti hanya dengan informasi yang sudah dikonfirmasi pemilik situs. Tautan WhatsApp/chatbot belum tersedia; setelah URL resminya diberikan, isi `contact.whatsappUrl` di `site-data.js` dengan tautan `https://...`. Tombol kontak baru aktif bila tautan HTTPS valid.

## Dashboard lokal

Buka `http://localhost:4173/dashboard.html` untuk mengedit teks per halaman dan mengganti logo, foto utama, foto profil, serta gambar proyek. Perubahan disimpan di `localStorage` browser dengan kunci `pramudito-site-overrides-v1`; halaman publik membaca kunci yang sama lewat `main.js`.

Gunakan **Ekspor cadangan** untuk mengunduh salinan sebelum membersihkan data browser. Dashboard belum memiliki login, autentikasi, atau penyimpanan server. Dashboard sengaja tidak ditautkan dari halaman publik dan tidak boleh diunggah ke hosting publik sebelum autentikasi dan backend dipasang.

## Pengujian

Jalankan server lokal di port 4173, lalu:

```sh
python3 -m unittest discover -s tests -v
node --check main.js && node --check site-data.js && node --check dashboard.js
```

Tes di `tests/` mencakup kontrak dashboard, aturan font akar mobile dan overflow, semantik navigasi/hero, pemisahan dashboard, serta pemeriksaan agar copy referensi tidak bocor ke berkas produksi.

## Catatan

Ini prototipe statis tanpa backend atau formulir pengiriman. Data tidak dikirim ke layanan mana pun. Gambar hero berasal dari ekspor desain Canva yang dibagikan untuk pekerjaan ini; ganti dengan foto berizin milik klien sebelum situs dipublikasikan.
