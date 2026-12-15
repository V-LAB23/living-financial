# LIFI V0.6.1 Public

Desktop V0.5 baseline, no login or role.
1. Install backend LIFI_CoreEngine_Public_V11.txt as CoreEngine.gs, retaining Code.gs and MasterData.gs. Back up spreadsheet first.
2. Run setupCoreEngine; confirm ok:true. Publish only data approved for public use. Run enablePublicAccess in Apps Script editor to enable anonymous reads and writes. disablePublicAccess turns off both.
3. Deploy as web app (execute as owner; Anyone), copy /exec URL.
4. Edit js/config.js and insert URL in quotes, upload all extracted files to root of existing GitHub repository.
5. Test in private browser window. No OTP, password, session.

WARNING: anyone with the endpoint can call snapshot, stageRka, compareRka and activateRka without authentication. Logs identify anonymous actors only. Keep spreadsheet private, test on a copy before real data, do not publish personal or unapproved draft data. Validations and logs are not access control. RKA import UI and RKO/transaction input UI are future phases. No public raw sheet access. No credentials or actual budget data embedded in frontend.
