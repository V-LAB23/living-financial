# LIFI V0.9 — Phase 5 Buku Penjagaan + RKO Autosave (RC1)
Baseline: V0.8 RKO Planner / Core 1.3-public; new Core 1.4-public. Same 21-tab schema, repository and gateway. No reimport, no reset. Light-only and public mode retained.

## Install on a test copy first
1. Back up spreadsheet and Apps Script; keep existing Code.gs and MasterData.gs. Replace only CoreEngine.gs with LIFI_Phase5_CoreEngine_V14.txt.
2. Save, run verifyPenjagaanWorkspace() and verifyRkoWorkspace() (read-only). Confirm ok:true, 21 tabs, core 1.4-public and expected budget/rows. Do not rerun setup/import.
3. Update existing Web App deployment with New version (same URL). Confirm GET reports 1.4-public. Upload ZIP contents to existing GitHub root and refresh Ctrl+F5. js/config.js retains previous public endpoint; on a test copy change endpoint to test deployment (do not connect test frontend to production accidentally).
4. Test Enter, Shift+Enter, Tab, Shift+Tab, Escape, overbudget and refresh. Wait for 'Tersimpan di database' before refresh. No confirmation per Enter. First autosave creates a draft, subsequent autosaves update that draft; active RKO is not modified. Mode change retains V0.8 confirmed reset semantics. Invalid edits are blocked, pending local values are kept when possible (localStorage; revision conflicts require manual reconciliation). Old RKO versions are preserved.
5. Test Buku Penjagaan: choose unit and account/month, add draft with initial amount, edit with final amount, check included, save, refresh. Change booking month independently of event date. Delete test record (soft delete). Review DB_TRANSAKSI and DB_LOG. Guard can record without active RKO, but target remains unavailable until RKO activation. Monthly and annual totals use final + included, not initial.
6. Global POLICY_REALISASI remains unchanged by this update. After the final-bendahara rule is verified and authorized, run enableFinalRealizationPolicy() once to include marked final amounts in Dashboard and spreadsheet formulas. Before this the Buku Penjagaan totals are labeled preview. Do not enable against unverified production records.

## Testing status
All JS syntax checked. Backend simulated in Node with mock spreadsheets: initial draft, update in place, reload-equivalent, retry, stale revision, budget rejection, volume, SPJ create/edit/final, independent date/month, idempotence, soft delete passed. Actual Google Apps Script deployment, browser keyboard and persistence against live Sheets not verified (browser environment blocked navigation). Do not treat RC1 as final release.

## Public access
No login/admin added; anyone with endpoint can read/modify allowed records. Anonymous changes are not attributable. Do not publish confidential or personal SPJ data. disablePublicAccess() disables API. Keep backups. Draft and active versions remain separate.
