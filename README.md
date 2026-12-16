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
