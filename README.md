# Living Fiscal V1.0 RC1 — Phase 06 Dashboard Integration

Baseline: V0.9 Buku Penjagaan RC1 + Core V1.4. Update Core V1.5-public and frontend V1.0 RC1. This is a release candidate, not a verified live deployment.

## Install
1. Back up the spreadsheet (including DB_TRANSAKSI, DB_RKO and CONFIG), Apps Script and existing repository. Prefer testing on a separate copy with its own gateway; do not point test clients at production. Keep Code.gs and MasterData.gs unchanged. Replace only CoreEngine.gs with `LIFI_Phase6_CoreEngine_V15.txt`.
2. Save and run `verifyDashboardIntegration()` from the editor. Expected phase 6, core 1.5-public, tabs 21, rows 117 for unchanged RKA, invalidTransactions 0, multiItemInvalid 0, ok true. Amounts and SPJ counts depend on existing data, not a fixed test amount. Stop if errors occur; do not reset the database or re-import master data.
3. Manage deployments → edit existing web app → New version → Deploy. Existing /exec URL should stay the same. The public-access switch and POLICY_REALISASI remain unchanged. Verify GET reports 1.5-public.
4. Extract the frontend ZIP to the existing GitHub repository root (index.html, js/, modules/, css/, assets/, .nojekyll). Overwrite matching files; retain repository settings. Existing endpoint in js/config.js preserved; adjust for test copy. Commit, wait for GitHub Pages deployment, then Ctrl+F5. Footer reads V1.0 Dashboard Integration RC1.

## Changes R11–R20 and Phase 6
- RKO numeric filter, Indonesian thousands separator, decimal volume, exact conversion Rp↔Vol preserving all 12 monthly values; if no exact conversion at up to 8 decimal places, reject rather than round or erase. Enter saves and moves only after database confirmation; prior budget/volume checks retained. Existing autosave draft and local recovery retained. Wider columns deliberately scroll horizontally.
- Buku Penjagaan unit cards bind directly to the filter and clear old search on switching; matrix rebuilt for chosen unit. One SPJ can select multiple items in the same account/SSK; each can enter volume (optional) and nominal initial/final. Volume entry computes initial from RKA unit price. A single SPJ retains one ID and one database row. All item final values must be provided or all remain blank. Legacy account-level entries can be kept or converted with explicit item selection.
- DB_TRANSAKSI retains columns A:S. The first multi-item write appends optional T `rincian_spj_json` (no new tab), storing item breakdown; existing rows are unchanged. A conflicting existing column T is rejected, not overwritten. Account totals and prior spreadsheet formulas continue using initial/final totals in K/L. Budget and known volume checks run on the server; old nominal-only records have unknown volume. Version comparison checks each selected item. Soft delete preserves the item breakdown.
- Matrix shows final included in realization (green), pending commitment (gold), and SPJ count. Pending amounts reduce available commitment budget but not actual realization. Final and initial are not double-counted. SSK/account totals updated after save/delete. Existing global policy is not enabled automatically.
- Dashboard uses real database snapshot: RKA, active RKO (draft preview if not active), final realization (clearly labeled preview if policy is not approved), commitments and number of SPJ. Cumulative chart, unit/month filter, dashed preview series; no physical performance figures invented. Dashboard reloads on return from workspace. Spreadsheet formulas remain governed by existing policy.

## Acceptance checks
Use a test copy. Do not create duplicate test SPJ in production.
1. RKO Snack/Kudapan: Rp150.000 → Enter → database confirmation → refresh; 150.000 remains. Switch to Vol (10 at Rp15.000), edit to 20, Enter → refresh → switch Rp (300.000). Try letters, paste invalid input, excess pagu, Esc, Tab. Validate row/account/SSK totals. Test another browser if possible. No pop-up when all changes are saved.
2. Guard: click TANBUNAK → HANPAN → KELAUTAN → DBHCHT; check matching SSK and account rows.
3. Add one SPJ with two item selections in same account. E.g. Snack 10 × 15.000 = 150.000; Makan 2 × 38.000 = 76.000 (if available in current RKA). Draft total 226.000 should be visible, count 1. Refresh; edit final values 125.000 and 70.000, check included; final 195.000, count remains 1; remove test transaction via soft delete. Validate DB_TRANSAKSI row count and JSON T.
4. Dashboard Jan and subsequent months: compare actual preview, target, commitments, count, unit filter and chart with RKO/guard. If policy is not approved, dashboard preview does NOT change official spreadsheet formula results. Do not enable global policy until authorized and data validated. If appropriate, existing editor-only enableFinalRealizationPolicy() remains available.
5. Run verifyDashboardIntegration() again. Confirm old transactions and RKO versions remain readable. Test overbudget and stale revisions; review DB_LOG. Phase 7 follows live acceptance.

## Test record
- Node syntax checks for Core Engine and every frontend JS: PASS.
- Node mock Sheets: RKO first and repeat autosave, refresh-equivalent readback, stale revision, overbudget, volume; legacy SPJ create/edit/delete; multi-item SPJ create/edit, duplicate rejection, per-item budget, count once, draft/actual/commitment aggregation, policy, soft deletion: PASS.
- Pure frontend functions: numeric format/parser and exact mode conversion/rejection: PASS.
- Browser navigation test: blocked by ERR_BLOCKED_BY_ADMINISTRATOR; keyboard, visual UI, unit filters, actual GAS deployment and Google Sheets persistence NOT verified. No changes made to live deployment. RC1 must be audited before production.

## Public access
Anyone with the URL can read and change records via permitted endpoints; anonymous logs cannot identify the actual person. Do not include sensitive/private financial or personal data, do not publish confidential SPJ. Use backups; disablePublicAccess() is available in the editor. This is not access control equivalent to an authenticated system.
