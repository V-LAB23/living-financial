# LIFI V1.3 RC3 — RKO & SPJ

Backend: Core Engine V1.9 tetap. Tidak perlu deploy GAS.

## Pemasangan dari RC1 Master Pegawai atau RC2
1. Ekstrak ZIP. Jangan upload ZIP sebagai file website.
2. Di GitHub buka folder modules, Add file > Upload files. Upload rko.js, rko-export.js, penjagaan.js dari folder modules hasil ekstrak. Commit: `RC3 - Update RKO and SPJ modules`.
3. Di GitHub buka folder css, upload components.css, rko.css, penjagaan.css dari folder css hasil ekstrak. Commit: `RC3 - Update table and SPJ styles`.
4. Kembali ke root repository, upload index.html dan README.md dari hasil ekstrak. Commit: `Release LIFI V1.3 RC3`.
5. Pastikan Actions deployment hijau. Refresh. Sidebar harus menampilkan Frontend V1.3 RC3, dan chip pada halaman RKO/Buku Penjagaan harus bertuliskan RC3. Semua URL aset di index memiliki v=133.

## Retest
- RKO: 4 baris rekap tiap SSK, tetap terlihat saat dilipat. Tiga SSK = 12 baris, ditambah 4 baris rekap total unit. Total dihitung dari nominal seluruh SSK dibagi pagu unit, tidak menjumlahkan persentase.
- Persentase bulanan pada baris SSK dan rekening, bukan per barang.
- Draf terakhir: mode Vol jika konversi nominal tepat; tidak mengubah versi aktif/historis. Migrasi sekali per RKA per browser pada RC3. Jika nominal tidak tepat, mode Rp tetap. Tunggu Tersimpan.
- SPJ DL baru: default gelondongan. Peserta: tombol Konfirmasi tepat di bawah daftar.
- Excel: 4 baris rekap per SSK dan total unit berwarna, rumus dan format persentase.

Uji Chromium dengan aset JS/CSS dari paket yang diinlining dan API simulasi: 12+4 baris, fold, nominal total unit, konversi mode, default gelondongan, tombol Konfirmasi. XLSX diuji struktur, formula dan format. Navigasi HTTP lokal diblokir lingkungan pengujian; deployment GitHub/GAS aktual belum teruji.

Catatan: akses publik tetap seperti versi sebelumnya; nama peserta dapat terlihat oleh publik. Jangan memuat data yang tidak diizinkan untuk dipublikasikan.

---

# LIFI V1.1 RC3 — Header Dashboard & Footer

Update frontend saja; Core Engine V1.7 tetap. Baseline: ZIP V1.1 RC2, bukan preview One Screen. Tidak ada perubahan skema database, API, kalkulasi, modul RKA/RKO/Buku Penjagaan, ukuran grafik, kartu statistik, kartu modul, atau parallax. Scroll tetap diperbolehkan.

Perubahan: hero ringkas, tombol Sinkronkan Data dengan loading di kanan atas, status koneksi dan waktu snapshot di hero, panel koneksi sidebar dihapus, footer tiga baris sesuai instruksi. Nomor versi RKA tetap ditampilkan pada hero. Cache busting aset v=113.

Pemasangan: ekstrak ZIP ke repository lama dan timpa file frontend. Pertahankan js/config.js jika URL gateway pernah diganti manual. Commit `Update LIFI V1.1 RC3 - Dashboard header and footer`. Setelah Pages berhasil, Ctrl+F5. Tidak perlu mengubah GAS atau menjalankan setup/verify ulang.

Retest: buka Beranda, cek header/footer, klik Sinkronkan Data, cek loading dan waktu koneksi setelah respons, buka modul dan kembali. Data angka harus tetap sama jika database tidak berubah. Tidak ada pengujian penulisan ke database produksi.

## Riwayat teknis RC2 (dipertahankan sebagai referensi)

# Living Fiscal (LIFI) V1.1 RC2 — Phase 07 hotfix

Baseline: V1.1 RC1 + Core Engine V1.6. Backend RC2: `1.7-public`.
This package keeps the existing GitHub frontend, public gateway, light theme, 21-tab schema, and previous transactions. The additions to multi-item SPJ are stored within the existing `DB_TRANSAKSI` column T JSON array; no new sheet or column is required. Existing rows are read without migration or reset. Do not run setup or import master again.

## Install
1. Back up the spreadsheet and old source; ideally test on a separate copy with its own deployment.
2. Replace only `CoreEngine.gs` using `LIFI_Phase7_CoreEngine_V17.txt`. Keep `Code.gs`, `MasterData.gs` and existing properties. Save.
3. Run `verifyFinalRelease` in GAS. Expect `phase:7`, `core:1.7-public`, `tabs:21`, `rows:117` for the current dataset, `invalidTransactions:0`, `multiItemInvalid:0`, `rkoOver:0`, `rkoTarget===guardTarget`, `ok:true`. Real amounts depend on stored data.
4. Manage deployments > Edit > New version > Deploy. Existing endpoint stays unchanged.
5. Extract ZIP at repository root. Replace all frontend files including modules, css and js. Preserve your actual gateway config in `js/config.js` if it differs from the RC1 package. Commit message: `Fix LIFI V1.1 RC2 - RKO and flexible SPJ`. Wait for Pages deployment, then Ctrl+F5. Assets use cache version 112.

## R31–R45
- R31: Cell candidate is separate from committed plan. Invalid Enter/Tab blocks movement and queue; local validation shows maximum. Valid Enter moves immediately. Invalid edit abandoned via mouse blur reverts to prior valid value.
- R32: Esc cancels uncommitted cell input and focuses the table, leaving input mode.
- R33–34: Backspace deletes digits across thousand separators; Delete clears entire cell and queues zero. Valid edited cell also commits on blur. Wait for Tersimpan before closing browser; local durable queue recovery remains in place. If old local invalid edits cause conflict, preserve/export local recovery and resolve before discarding.
- R35: Rp/Vol converts exactly if possible. If impossible due to decimal precision, confirmation allows clearing the 12 months for that detail and choosing the new mode; cancelling retains old data. No silent rounding. RKO still has strict limits per detail.
- R36: Remove RKO column from Buku Penjagaan matrix; RKO preview remains in summary/dialog and Dashboard.
- R37: Live SPJ card warning and save gating. Non-DL budget/volume excess blocks save. DL item excess is amber warning; account excess red and blocks save.
- R38: DL departure, return, duration in inclusive calendar days, and nights. Duration sets return date, dates update duration. Dates stay within TA 2027. Dates are independent of month book. Old account-only transactions require detail selection to record new multi-day duration.
- R39: Transport defaults to manual total; alternative breakdown (ticket, toll, taxi/online, rental default Rp350,000, other) or kilometer × actual price. Rental default can be changed to zero. Only selected input mode contributes to total.
- R40: Disable form autocomplete for description/reference; browser may override this hint. Browser history and stored SPJ transactions are not deleted.
- R41: One commitment amount per matrix cell (final amount if supplied, initial otherwise). Green only if all transactions are marked included/final; yellow if any pending. Count only on hover/focus; click to see individual status/amounts. Global official realization policy remains unchanged.
- R42: Deletion persists as zero; refresh Dashboard after server acknowledgment and reload guard data if no dialog is open. Dashboard uses RKO active if set, otherwise latest draft. An existing active RKO is intentionally not overwritten by draft edits.
- R43: For Buku Penjagaan DL only, excess planned item volume/nominal allowed if aggregate of existing commitments + new SPJ stays within the same account in the same SSK/unit. No borrowing across SSK/accounts. Backend checks cap under existing locking. Non-DL retains strict limits.
- R44: Remove `utm_*` query parameters on app startup; preserve other query parameters/hash.
- R45: Item input mode, volume, actual unit price, amount, transportation details and trip end date persist in existing JSON. Actual price never updates RKA/RKO. Volume × actual price must equal initial nominal in whole rupiah. Manual amount has no volume. Final correction changes financial amount; initial price/volume remain as submitted.

## Acceptance tests (test data only)
1. RKO: type huge value, Enter/Tab must remain in cell; correct and Enter, then immediate navigation. Esc reverts uncommitted edits. Backspace one digit; Delete clears. Wait for saved, refresh. Verify Dashboard becomes zero if all draft RKO values for selected period are zero and no active RKO exists.
2. RKO: switch exact Rp150,000 at Rp15,000/unit to Vol 10; switch back. Test nonexact nominal: confirm clear or cancel. Check draft persists.
3. Non-DL: input over remaining volume/pagu, card red, cannot save. Change to valid, save.
4. DL: hotel plan 1 × Rp750,000, input 2 × Rp600,000. Item warning, allowed within same SSK/account ceiling. Add transportation breakdown or manual total; check no double-count, confirm excessive account total blocked. Dates 5–6 Jan = 2 days / 1 night. Save and reopen to verify metadata persists.
5. SPJ: save draft, same final or corrected final. Check single total per cell, all-final green, mixed or draft yellow, count on hover. Confirm old transactions intact. Clean up simulation transactions via normal UI, not by deleting database rows.
6. UTM: open with `?utm_source=example#guard`; confirm address is clean and correct page is retained.

## Tests run in development
- Node syntax check frontend scripts and Core Engine.
- Node simulated sheets: original RKO save/retry/conflict, over-budget rejection, draft clear reaches snapshot, old SPJ and finalization, trip actual price + flexible volume, transportation sum, dates, account cap and non-DL cap.
- Chromium with mocked API: RKO instant navigation, queue in flight, invalid Enter, Esc, Backspace, Delete, mode switch, refresh recovery; SPJ same/correction, trip dates, price, transportation detail, single amount and color.
- Live GAS/Sheets and real GitHub Pages deployment were not run by assistant. Verify actual persistence, latency, access, and data correctness after install. Do not activate official realization policy automatically.

## Security note
Current public read/write design is retained per project baseline. Anyone who knows the endpoint may be able to change data; do not use for official financial transactions or private data until authorization and access policy are verified. Backup database first.

## V1.2 RC1 — Feature Expansion 01: POK
Baseline: V1.1 RC3 + Core Engine V1.7. Update frontend to V1.2 RC1 and replace only CoreEngine.gs with LIFI_POK_CoreEngine_V18.txt. Do not rerun setup/import or activate realization policy. Backup spreadsheet first. Run verifyPokWorkspace in editor; expected core=1.8-public, module=POK, tabs=21, ssk=10 if all 9 SSK + DBHCHT are present, ok=true. Actual counts depend on active RKA. Redeploy previous GAS deployment with New version; retain /exec and js/config.js gateway. Extract ZIP and overwrite files in GitHub, commit, refresh Ctrl+F5.

### POK functions
- Cumulative January through selected month: RKA pagu per SSK, active RKO (or latest draft), final SPJ included in realization (preview while global policy is not approved). Missing RKO remains blank. Target physical is RKO target/pagu, not independent physical measurement. Physical actual defaults to effective finance/pagu, capped at 100%, rounded to 2 decimals; operator corrects against actual activity progress. Total physical is pagu-weighted.
- Edit finance (integer rupiah) and physical (0–100%, up to 2 decimals, comma separator); Enter commits locally and navigates downward, totals recompute. Manual overrides isolated from source data. Reset per row or visible filter; Save draft POK required to persist. History stores full immutable monthly snapshots in DB_LOG, scoped to active RKA version and month. Live report always uses current source data with saved overrides; archive freezes numbers at save. History UI shows latest 50 revisions of the selected month/active RKA. Historical RKA-version reports remain in DB_LOG but are not selectable in current UI. Public access remains anonymous; audit records anonymous actor and timestamp, not person identity. Source values and overrides appear in snapshot; no extra sheet is created.
- Copy table and XLSX export (numeric cells, percentage formatting). Excel includes grouped Target/Realisasi headers, deviasi fisik and keuangan. Extra deviasi keuangan column is intentionally added after existing TU format. No dashboard chart change except new POK module card/navigation.
- Explicit save uses server-side lock and revision check. If conflict, refresh after deciding how to preserve local changes. No automatic overwrite of edits in another session. Unsaved corrections are local and guarded by confirmation; not auto-saved. Global realization policy is never changed. Do not present preview as official financial realization.

### Incremental acceptance test (no need to retest all prior workspaces)
1. POK menu and card; select a month and unit, check data source totals per SSK.
2. Edit financial and physical values, Enter, inspect totals, Manual marker and deviation. Reset a row. Save draft and reload, verify manual values persist; open history and confirm snapshot remains immutable after source changes.
3. Export XLSX, verify nominal and percent cells and total. Reset test overrides and save after testing (use test data/backup).
4. Smoke test navigate back to Dashboard and RKO/Buku Penjagaan; values unchanged by POK edits.

### Tests performed
Node syntax for all JS and GAS; mocked backend tests for cumulative source, override persistence, archived snapshot, validation, stale revision rejection, reset, month isolation; frontend pure calculation/filter/parser tests; XLSX generated and read by openpyxl, verified numeric money and percentage. Browser e2e attempt blocked by environment (ERR_BLOCKED_BY_ADMINISTRATOR on localhost). Real GAS, browser event behavior, clipboard, and actual Sheets persistence not yet verified. Original module files unchanged byte-for-byte.


## POK V1.2 RC2 — filter Subbagian
Frontend only. Core Engine V1.8 remains unchanged. Default TANBUNAK; cards for each available unit, sorted by TANBUNAK, HANPAN, KELAUTAN, DBHCHT, then SSK number. Recap includes DBHCHT as separate group, retains all-unit total. Export uses selected rows only. Existing overrides, drafts, archive, and original modules retained. Upload index.html, css/pok.css, modules/pok.js only, or extract full ZIP. Preview is offline simulation, never connects to GAS.

## V1.3 RC1 — Feature Expansion 02 (R54–R61)
- Baseline V1.2 POK RC2; changes restricted to RKO, Buku Penjagaan, new XLSX exporter, and cache versions. POK/RKA/dashboard modules unchanged.
- New RKO defaults to Vol. Existing saved modes and amounts remain unchanged. Button **Vol untuk sel kosong** converts only zero-allocation Rp rows of selected unit after confirmation. Monthly account percent = month amount / account annual pagu, not cumulative. Excel exports committed snapshot, full Jan–Des, one nominal sheet per selected unit, formulas for monthly percentages/totals, raw input sheet, recap for all units. Excel calculates formulas on open.
- DL participants: optional multi-select, searchable, add names, comma-separated summary; browser-local roster supplemented by names already saved in same unit. 46 names from the supplied roster (name column only) are preloaded across units. Names on SPJ are public with current access policy; enter only names authorized for public sharing, no NIP or other sensitive details.
- DL SPJ per-item or gelondongan (account-level). Lump sum counts once in committed/actual; no arbitrary item/volume allocation. Hard limit = annual account budget in same SSK, including existing commitments. Non-DL stays per-item (legacy account-only transactions remain editable). Supports draft/final/correction and dates. New optional DB_TRANSAKSI column U metadata_spj_json auto-created on first save; old A–T unchanged and tab count stays 21. Do not downgrade backend to V1.8 after saving new metadata without backup/migration; older frontend does not support new account-level records.
- Backup sheet; replace CoreEngine.gs entirely with V1.9; run verifyFeatureExpansion and verifyPokWorkspace; deploy new version of existing deployment. Upload ZIP contents to GitHub, preserve config.js if endpoint differs, Ctrl+F5 after Pages deployment. Commit: Add LIFI V1.3 - RKO Excel and DL SPJ expansion.
- Tests: JS syntax, Chromium with in-memory mock API (monthly %, export, participants, save lump), backend mock (save/edit/budget block/legacy metadata), XLSX ZIP/XML/formula structure. Live GAS writes, cross-device roster, actual Excel application and POK regression not verified. Preview HTML uses partial simulated data only; do not upload it.

## V1.3 RC1 — master pegawai supplement
46 unique names loaded from the supplied Excel file; no NIP, rank, position, or other columns included. Roster available across units. Names embedded in the frontend become public when published to GitHub Pages; publish only with authorization. Custom names remain browser-local until selected on a saved SPJ. Backend V1.9 unchanged. Only penjagaan.js, its index cache version, and README changed.

## V1.3 RC2 — R62–R66
- RKO: persentase bulanan pada baris SSK dan rekening, tanpa persentase per rincian. Empat baris rekap setiap SSK dan rekap unit tetap tersedia. Rekap mencakup semua rekening SSK, termasuk ketika pencarian aktif atau baris dilipat.
- Mode Vol: ketika draf terbaru yang dapat diedit dibuka pertama kali di browser ini, rincian Rp kosong dan rincian Rp yang dapat dikonversi tepat dan masih valid diubah ke Vol melalui antrean autosave. Nilai rupiah bulanan tetap sama. Rincian tidak dapat dikonversi tetap Rp. Versi aktif/historis dan pemulihan antrean lama tidak dimigrasi otomatis. Penanda migrasi disimpan per RKA di browser; browser lain dapat menjalankan migrasi lagi. Tunggu status Tersimpan. Mode Rp tetap dapat dipilih sesudahnya.
- RKO Excel: persentase bulanan per SSK dan rekening, empat baris rekap per SSK, serta total dan rekap unit. Semua rekap berasal dari formula nominal, bukan rata-rata persen.
- Peserta DL: master 46 nama tetap; tombol Konfirmasi menutup dropdown, pilihan dipertahankan. SPJ DL baru default Gelondongan; transaksi lama mempertahankan metode asli, non-DL tetap per item.
- Input kuning seragam, nominal dominan, persentase lebih kecil, nol redup, rekap kumulatif tegas. CSS tambahan dibatasi pada workspace terkait.
- Instalasi: backup, ekstrak ZIP, timpa frontend GitHub. Pertahankan js/config.js jika URL Gateway telah diubah. Commit `Fix LIFI V1.3 RC2 - RKO recap and SPJ defaults`, tunggu Pages, Ctrl+F5. Tidak perlu deploy ulang GAS V1.9.
- Pengujian lokal: Chromium dengan HTML, API, penyimpanan lokal dan UUID simulasi. Uji konversi tepat/tidak tepat, rekap, lipat SSK, tinggi sel, ekspor XLSX, default gelondongan dan konfirmasi peserta. Pengujian aktual GAS dan browser produksi masih diperlukan. Nama dan transaksi masih dapat terlihat publik sesuai arsitektur sebelumnya; jangan masukkan informasi yang tidak boleh dipublikasikan.

## V1.3 RC4 — R68–R72
- RKO: target input tahunan = pagu RKA; input, progres, sisa/kelebihan per unit dan keseluruhan. Tidak mengubah validasi atau mekanisme penyimpanan.
- Buku Penjagaan: Pagu, Total SPJ Berjalan (draf + final), Realisasi Berjalan (final masuk realisasi), Sisa tersedia (pagu − total SPJ). Progress bar menunjukkan final dan belum realisasi. Status pratinjau tetap dipertahankan.
- Beranda: hanya ganti label Komitmen SPJ menjadi Total SPJ Berjalan; cakupan bulan tetap mengikuti filter.
- Upload modules/rko.js, modules/penjagaan.js, js/dashboard.js, css/components.css, index.html dan README.md. Core Engine V1.9 tetap.
- Uji RC4: sintaks JS seluruh file, Chromium dengan API dan storage simulasi: nominal dan persentase ringkasan RKO/Buku Penjagaan, kelebihan input 105%, serta pemilihan unit. Live GAS/GitHub tidak diuji.

## V1.3 RC5 — Multi-user RKO (Core Engine 2.0)
**Jangan jalankan ulang setup/import RKA, jangan hapus database, jangan buat deployment baru yang mengganti URL.** RC5 berasal dari RC4; tabel, alokasi, POK, RKA, Buku Penjagaan, dashboard, ekspor, dan master pegawai tetap. Tidak ada perubahan skema spreadsheet. Fokus perubahan adalah RKO.

### Upgrade aman saat RC4 masih digunakan
1. Minta semua pengguna berhenti mengisi sebentar. Yang masih dapat menyimpan, tunggu status Tersimpan. Yang sedang konflik di RC4, gunakan Muat ulang → OK pada pertanyaan unduh cadangan → **Batal** pada pertanyaan membuang edit. Simpan JSON di komputer. Jangan hapus site data/localStorage. Jangan membuang draf jika belum punya cadangan.
2. Cadangkan spreadsheet (buat salinan) dan simpan CoreEngine.gs lama. Di Apps Script, **ganti hanya isi CoreEngine.gs** dengan LIFI_CoreEngine_V20.txt. Code.gs, MasterData.gs dan sheet tetap.
3. Save, opsional jalankan fungsi read-only `verifyMultiUserRko`. Hasil yang diharapkan: core=2.0-public, patchProtocol=1, over=0, ok=true. Nominal dan versi harus sesuai data sebelum upgrade. Jika gagal, hentikan instalasi dan periksa hasil. Tidak perlu setup ulang atau mengaktifkan RKO.
4. Deploy → Manage deployments → Edit deployment Web App sebelumnya → New version → Deploy. URL /exec tetap; pengaturan akses tetap. RC4 lama masih dilindungi pengecekan revision, namun mode multi-user membutuhkan RC5. Aktivasi RKO sekarang mewajibkan revision terbaru.
5. Ekstrak ZIP RC5; upload isi ZIP ke root repo GitHub (bukan ZIP-nya). Timpa index.html, js/api.js, modules/rko.js, css/rko.css, README.md; file lain sama seperti RC4. Pertahankan js/config.js milik deployment jika URL berbeda. Commit `Fix LIFI RC5 - concurrent RKO cell saves`. Setelah Pages selesai, semua pengguna buka ulang/ Ctrl+F5. Periksa sidebar Frontend V1.3 RC5. Jangan clear site data.
6. Jika RC4 punya draf aman (revision sama), RC5 dapat memulihkan otomatis. Jika server berbeda, RC4 tidak menyimpan snapshot dasar, jadi aplikasi **tidak menebak** perubahan milik pengguna. Panel pemulihan membandingkan server vs lokal; centang hanya angka sendiri, lalu Terapkan pilihan saya. Jika cadangan sudah diekspor dan draf browser tidak tersedia, tombol Pulihkan cadangan menerima JSON tersebut untuk pemilihan manual. Jangan pilih angka milik rekan atau menimpa angka mereka tanpa koordinasi.

### Perubahan
- Payload berisi rincian yang benar-benar diedit, nilai sebelum/sesudah; server membandingkan per bulan di bawah ScriptLock. Sel berbeda pada rincian yang sama dan subbag berbeda dapat digabung. Jika sel yang sama diubah menjadi nilai berbeda, hanya rincian terkait ditahan; rincian lain tetap tersimpan. Mode Rp/Vol berlaku untuk 12 bulan sekaligus sehingga perubahan mode bersamaan memerlukan konfirmasi. Batas pagu dan volume tetap diperiksa di server setelah penggabungan. Jika gabungan melampaui batas, rincian itu tidak ditulis.
- Panel konfirmasi menyajikan nilai server vs edit sendiri. Pilihan Gunakan server atau Simpan edit saya memerlukan keputusan pengguna; tidak ada penggantian diam-diam. Jika pagu gabungan berlebih, koreksi rincian dahulu.
- Enter/Tab tetap berpindah setelah validasi lokal; antrean dikirim otomatis, data yang diterima dari server digabung dengan edit baru yang terjadi saat permintaan berjalan. Jika respons tiba saat pengguna mengetik, hasil ditunda sampai komit/keluar sel agar teks tidak ditimpa. Refresh ringan setiap sekitar 20 detik saat RKO terbuka, tanpa perubahan lokal, dan tidak sedang mengetik. Layar dengan antrean aktif menerima data terbaru melalui respons simpan. Saat offline/timeout, cadangan lokal dipertahankan, kesalahan sementara dicoba ulang terbatas, dan tersedia Simpan draf/Unduh cadangan.
- Draf baru tetap default Vol. Konversi otomatis seluruh rincian Rp saat browser pertama kali membuka RKO (RC2–RC4) dinonaktifkan agar tidak mengubah mode yang sedang digunakan orang lain; gunakan tombol Vol untuk sel kosong atau ubah mode pilihan sendiri.
- Tidak ada perubahan public read/write/authentication: pengguna masih anonim. Multi-user tidak berarti pembatasan akses berdasarkan subbag. Modul POK, Buku Penjagaan dan RKA tidak diubah untuk kolaborasi pada revisi ini.

### Cek setelah update (cukup pengujian tambahan)
- Gunakan 3 perangkat atau profil browser, pastikan semua melihat RC5. Masing-masing isi rincian berbeda dengan angka kecil yang valid, tunggu Tersimpan, lalu lihat nilai ketiganya muncul di perangkat lain (setelah sinkronisasi atau reload).
- Uji dua bulan berbeda pada rincian yang sama (asal gabungan tetap dalam pagu); keduanya harus tersimpan. Uji sel sama pada dua browser dengan angka berbeda; pengguna kedua mendapatkan konfirmasi, bukan menimpa. Gunakan data uji yang disepakati dan pulihkan nilai asli setelah pengujian; jangan mengganggu alokasi riil.
- Pastikan mode Vol, Enter dan batas pagu masih berfungsi. Jangan Aktifkan RKO untuk uji ini.
- Uji simulasi lokal Node: 3 pengguna, pembuatan draf pertama, bulan berbeda, konflik sel, perubahan mode, overflow gabungan, retry idempoten, penghapusan ke nol, proteksi RC4, pergantian versi aktif, payload invalid; state frontend untuk edit saat request berjalan, konflik lokal, rebase, recovery RC4/RC5. Sintaks semua JS dan GAS dicek. Chromium tidak dapat dijalankan di lingkungan coding ini (binary browser tidak tersedia); pengujian interaksi DOM/browser dan GAS/Sheets produksi belum dilakukan. Jalankan tes setelah deploy.

## V1.3 RC6 — Antrean multi-user (hotfix Core Engine V2.1)
- Berdasarkan RC5 dan V2.0; skema DB, data RKA/RKO/SPJ/POK, versi anggaran, formula, dan proteksi konflik per sel tidak berubah. Indikasi masalah produksi: banyak eksekusi berhenti pada 20–21 detik, selaras dengan waitLock(20000). Log detail belum tersedia.
- Request publik tetap memakai ScriptLock yang sama. Jika tidak memperoleh lock dalam 0,9 detik (baca) / 2,5 detik (tulis), kembalikan BUSY_RETRY tanpa membaca/menulis spreadsheet. Frontend melakukan retry berjeda dengan jitter; untuk RKO payload in-flight dan cadangan lokal dipertahankan. Tidak mengulang mutasi yang telah berjalan secara otomatis di modul lain; transport hanya mengulang BUSY_RETRY, yang berarti belum memperoleh lock.
- Autosave mengelompokkan edit selama jeda sekitar 1,6–2,1 detik, maksimal burst sekitar 6 detik sebelum mengantrekan kirim (lebih lama jika ada request aktif atau server sibuk). Minimal sela kirim 1,4 detik; sinkronisasi pasif RKO menjadi 35–50 detik dengan jitter antarperangkat. Enter tetap pindah sel tanpa menunggu database.
- Untuk draf aktif autosave, backend menggunakan satu operasi setValues pada rentang perubahan, kemudian verifikasi ulang rentang itu; baris yang tidak berubah di luar rentang berasal dari snapshot server di dalam lock. Log dan validasi pagu/volume dipertahankan.
- Impor backup RC5/RC6 yang memiliki base+plans membandingkan tiga versi dan menampilkan hanya perubahan yang memang dibuat di perangkat asal, bukan semua perbedaan dengan server. Pilih perubahan yang benar; jangan mengunggah JSON cadangan ke GitHub.
- Instalasi: hentikan pengisian sementara, masing-masing unduh cadangan. Cadangkan spreadsheet. Ganti **CoreEngine.gs saja** (BUKAN Kode.gs atau MasterData.gs) dengan isi V2.1, save, deploy versi baru pada deployment yang sama. Ekstrak ZIP dan upload isinya ke root repo; pertahankan config.js jika berbeda. Commit `Fix LIFI RC6 - autosave queue contention`. Setelah GitHub Pages RC6 aktif, user buka ulang (Ctrl+F5; jangan clear site data). Edit lokal RC5 dipulihkan jika masih ada, atau pilih Pulihkan cadangan bila diperlukan. Tunggu Tersimpan sebelum melanjutkan. Jangan jalankan setupCoreEngine, jangan import ulang RKA, jangan Aktifkan RKO untuk pengujian.
- Cek setelah update: Core Engine V2.1-public, frontend RC6. Tunggu semua pengguna dapat membaca data. Satu pengguna pulihkan antrean lama terlebih dahulu, kemudian uji lagi 3 pengguna. Jika BUSY_RETRY muncul, tunggu percobaan otomatis. Jika error tetap terjadi, lihat log doPost di Apps Script sehingga penyebab lain dapat diidentifikasi.
- Uji Node simulasi: regresi multi-user, konflik sel/volume/pagu, riwayat aktif, retry idempoten, penggabungan edit saat flight dan recovery, penolakan lock tanpa write serta pelepasan lock, transport retry. Syntax diperiksa. Browser interaksi dan GAS/Sheets produksi belum diuji untuk RC6; kapasitas sebenarnya bergantung pada latency server. Tidak ada data yang ditulis ke produksi selama pengujian.
