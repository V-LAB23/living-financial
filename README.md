# LIFI V0.8 — RKO Planner + RKA Audit #1

## Installation
1. Back up the Google spreadsheet. Keep Code.gs and MasterData.gs.
2. Replace CoreEngine.gs with LIFI_Phase4_CoreEngine_V13.txt. Save and run verifyRkoWorkspace. Do not rerun setup/import.
3. Update the existing web app deployment: Manage deployments > Edit > New version. Keep the /exec URL. Confirm version 1.3-public.
4. Upload the contents of this ZIP to the existing GitHub repository root. config.js already contains the existing endpoint. Refresh with Ctrl+F5.

## RKO workflow
Select unit and expand SSK/account. Enter Jan–Dec values directly in yellow cells. Rp mode uses nominal rupiah; Vol mode multiplies input by the active RKA unit price. Switching modes clears that line's allocations after confirmation. Save draft creates a new full snapshot; the previous active RKO stays active. Activate only once every line is fully allocated within its own budget (and volume if Vol mode). Activation affects LIFI and formula views; it is NOT formal legal approval. Old RKO remains in the database when RKA changes, but no target is carried forward automatically. Older versions attached to the current RKA can be viewed; older-parent versions remain in DB_RKO/DB_VERSI.

## RKA audit
Over-budget delta displayed red on KPI and increased unit/SSK/account amounts. Light-only interface; prior theme preference cleared. Denser RKA rows and sticky table header.

## Important
Public unauthenticated read/write mode continues as requested. Anyone can modify allowed records while public access is enabled. Use a copy for mutation tests and do not expose data unless publication is authorized. disablePublicAccess() shuts off the API. No sample RKO values are shipped. Physical indicators and transactions remain separate, not derived from finance. Actual Google Apps Script deployment and spreadsheet formulas have not been tested against the live database.
