# Ringkasan UI/UX — Landing Page Pramudito

## Arah visual

Satu sistem visual terang mengikuti `assets/canva-template-reference.png`:

- Latar netral terang `#f2f1ee`, kartu putih hangat, tinta hampir hitam `#0d0d0c`.
- Tipografi sans tebal untuk headline dan body memakai stack Inter/Helvetica/Arial/system-ui; aksen italic serif lama sudah dihapus.
- Header berisi brand di kiri, navigasi lima halaman di kanan, dan tombol CTA pill hitam.
- Hero desktop dua kolom: copy dan CTA di kiri, gambar handshake di kanan dengan bingkai organik dan outline hitam tebal.
- CTA utama berupa pill hitam penuh. CTA sekunder berupa tautan garis bawah.
- Detail kontak di panel kontak dan footer memakai penanda lingkaran.
- Tidak ada pilihan tema atau override `prefers-color-scheme`; hanya satu sistem terang.

## Implementasi pada DOM nyata

`styles.css` ditulis ulang untuk kelas yang benar-benar dirender `main.js`, bukan kelas lama yang tidak pernah muncul:

- Header/navigasi: `.site-header`, `.header__inner`, `.brand`, `.site-nav`, `.site-nav__link`, `.site-nav__cta`, `.nav-toggle`. Menu mobile memakai atribut `data-open` dan tombol `aria-expanded`/`aria-controls`; breakpoint CSS `max-width: 860px` cocok dengan breakpoint tutup otomatis `min-width: 861px` di `main.js`.
- Hero beranda: `.hero`, `.hero__copy`, `.display`, `.hero__actions`, `.hero__figure`, `.hero__media`, `.hero__caption`, `.hero__note`.
- Bagian lain: `.statement`, `.principles`, `.section-head`, `.split`, `.monogram-panel`, `.portrait-panel`, `.focus-grid`, `.focus-card`, `.feature`, `.project-art`, `.project-meta`, `.cta-band`, `.page-hero`, `.notice`, `.focus-row`, `.workflow`, `.project-grid`, `.project-card`, `.contact-panel`, `.channel-list`, `.contact-grid`, `.footer__grid`.
- Halaman dalam berbagi komponen yang sama untuk hero halaman, notice, daftar batasan, alur, kartu proyek, panel kontak, dan footer.

## Perbaikan teknis

- Menghapus `html { font-size: 15rem; }` pada media query mobile; ukuran akar tetap `16px`.
- Mengganti shorthand `font` yang rusak di `body` dengan properti `font-family`, `font-size`, dan `line-height` yang valid.
- Menghapus tiga deklarasi `--design` yang saling menimpa, variabel `--border-width: 1px 2px` yang tidak valid, dan override mode gelap.
- Menghapus aturan bertingkat tidak valid (`last-child` di dalam `.focus-area`) dan selector lama seperti `.site-header .logo`, `nav.main-nav`, `.hero .headline`, `.card--project`, `.focus-area`, `.project-grid` versi lama, serta `.contact-section .whatsapp-url`.
- Menjaga lebar konten dengan grid `minmax(0, 1fr)`, `min-width: 0` pada anak grid, `max-width: 100%` pada gambar, dan `overflow-wrap` untuk nilai kontak panjang.

## Aksesibilitas dan responsif

- `:focus-visible` dengan outline 3px; kontras outline putih di panel gelap.
- `.skip-link` terlihat saat difokuskan; `.sr-only` tersedia untuk label tombol menu.
- `@media (prefers-reduced-motion: reduce)` mematikan animasi, transisi, dan smooth scroll.
- Breakpoint utama: 860px (navigasi mobile dan tumpukan hero/grid), 620px (padding dan CTA lebar penuh, metadata proyek satu kolom).
- Diuji pada lebar 320, 390, 430, 768, 1280, dan 1440px tanpa overflow horizontal.

## Dashboard

Dashboard lokal tetap terpisah di `dashboard.html`/`dashboard.js`/`dashboard.css` dan tidak ditautkan dari halaman publik. Data editan disimpan di `localStorage` dengan kunci `pramudito-site-overrides-v1` dan dibaca `main.js` saat halaman dimuat. Dashboard tidak memiliki login atau backend dan tidak boleh dipublikasikan tanpa autentikasi.

## Berkas terkait

- `styles.css` — sistem visual tunggal dan aturan responsif.
- `index.html`, `tentang.html`, `fokus.html`, `proyek.html`, `kontak.html` — hanya `meta theme-color` disesuaikan ke `#f2f1ee`; struktur dan rute tetap.
- `README.md` — dokumentasi menjalankan situs, halaman, dashboard lokal, dan pengujian.
- `tests/test_landing.py` — regresi aturan CSS, semantik navigasi/hero, pemisahan dashboard, dan copy referensi.
