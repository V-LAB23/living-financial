# LIFI — Living Fiscal | V0.2 Desktop Scaling & Lightweight Parallax

## GitHub Pages
1. Buat repository `living-financial` (public jika menggunakan GitHub Pages gratis).
2. Ekstrak ZIP, unggah **isi ZIP** ke root repository, termasuk `index.html`, `assets`, `css`, `js`, `modules`, dan `.nojekyll`.
3. Commit ke branch `main`. Buka Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save.
4. Buka URL yang ditampilkan GitHub Pages setelah deployment berhasil.

## Pengujian
- Beranda, RKA, RKO, Buku Penjagaan; navigasi browser back/forward.
- Filter unit dan bulan. Pagu demo mengikuti unit; grafik kosong dengan sengaja.
- Mode terang/gelap tersimpan lokal; jam WIB; sidebar desktop dan bottom nav HP.
- Tidak ada data resmi, login, penulisan database, atau koneksi GAS. Semua pagu simulasi.
- Font Outfit dan DM Sans dimuat dari Google Fonts; font sistem otomatis dipakai jika offline.

## Struktur
- `css/tokens.css` palet; `layout.css` struktur/responsif; `components.css` UI; `motion.css` animasi.
- `js/api.js` adapter demo, `dashboard.js` filter dan tampilan, `app.js` navigasi, tema, jam.
- `modules/` shell halaman untuk fase berikutnya.

Logo SVG adalah konsep awal, bukan logo instansi. Data sensitif jangan dimasukkan ke repository publik. Phase 2 akan membuat koneksi server dan validasi akses.

## Update V0.2
Unggah isi ZIP ke root repository dan commit. Tidak perlu mengatur Pages ulang. Data masih simulasi.
