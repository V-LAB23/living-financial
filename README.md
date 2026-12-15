# LIFI V0.7 — RKA Workspace

Update Phase 3A–3H for the existing `living-financial` GitHub Pages repository. Desktop-first. Dashboard and the existing RKO/Buku Penjagaan placeholders are retained.

## Install in order
1. Back up the LIFI spreadsheet; keep it private. Public web API has no authentication and any visitor may read/change published data. Only use authorized public data; test writes on a separate test deployment/copy.
2. In the existing bound Apps Script project, replace **only** CoreEngine.gs with LIFI_CoreEngine_Public_V12.txt. Retain Code.gs and MasterData.gs.
3. Save and run `verifyRkaWorkspace`. Expected initial result: rows 117, shs 68, versions 1, active RKA-2027-DRAFT-001, total 1247935000, comparisonSelf unchanged 117, ok true. No setup/import or test writes needed.
4. Deploy > Manage deployments > edit the existing Web app > Version: New version > Deploy. Keep the existing /exec URL. Check its GET health response shows `1.2-public` and PUBLIC_READ_WRITE if public access was already enabled.
5. Upload all files/folders in this ZIP to the repository root, commit. js/config.js already contains the previously supplied /exec URL; change only if the URL differs. Do not upload the Apps Script TXT or original RKA Excel to GitHub. Force refresh after deployment.
6. Open RKA. Confirm the 4 work areas and 117 details; test import with the original workbook and close preview without saving. Do not activate a trial version in the production database.

## RKA
- Filter unit, search text/code, fold SSK and account groups, browse SHS, add/edit/remove details in a local draft. All changes become a complete version of all units, not an overwrite of active data. Manual detail IDs are retained for subsequent manual versions.
- Import native .xlsx only, using the specific seven-column `cetak_rkpd_renja.xlsx` export layout and KPKP2 subactivity. Files are parsed locally in the browser, without CDN. Reject unknown SSK, duplicate code, incorrect subtotal, mismatched row amounts and formulas in required numeric fields. Source year/status must be checked by the user. Other formats need mapping; no .xls/PDF support. Source codes can be renumbered by external systems; review additions/removals before activation.
- Compare changes, save inactive version, compare again against current active version, then type version ID to activate. Existing transaction mapping/pagu conflicts and changes to referenced descriptions/units are blocked. Existing RKO rows are preserved but active RKO is cleared for review on RKA activation. Activation is an app state change, not an official government approval.
- Public mode has no verified user attribution; all changes are logged as PUBLIK_ANONIM. Confirmation is not authentication. `disablePublicAccess` in Apps Script is the emergency stop.

## Test limitations
Local Chromium test used actual source data in an in-memory mock API, not live GAS. Original workbook parsed 117 details, total 1247935000, identical to baseline. Local edit preview changed exactly one row. Backend unit tests simulated reads, version sequence, comparisons, stale rejection and stage dispatch; live staging/activation and rollback have not been exercised. No production data written by tests.
