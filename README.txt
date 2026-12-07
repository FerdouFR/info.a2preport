ITBL Report Regenerator - build 20261207a
==========================================

FILES (shob gula ekshathe upload korte hobe)
  index.html                  main tool (single file, 650 KB)
  logo.png, icon-512.png, apple-touch-icon.png, favicon*.png/.ico
  .nojekyll                   (hidden file - GitHub Pages e lagbei)
  ITBL_Central_AppsScript.gs  central server code v8 (Google Apps Script)
  MANIFEST.txt                size + SHA-256 (upload er por check korar jonno)

GIT / GITHUB PAGES PUBLISH
  1. Zip extract kore "site" folder er VITORER shob file repo root e rakho (index.html root e thakbe).
  2. Hidden file .nojekyll miss korba na.
  3. git add -A && git commit -m "build 20261206e" && git push
     (ba GitHub web e "Upload files" diye drag-drop. Editor e copy-paste korba na - eta e file kete/blank hoy.)
  4. Upload er por: sha256sum index.html  -> MANIFEST.txt er sathe milao.
  5. Browser e Ctrl+F5. Site nijei notun build reload kore (meta build = 20261206e).

CENTRAL SERVER (password / settings sob browser e sync)
  1. Google Apps Script e purano code muche ITBL_Central_AppsScript.gs paste koro.
  2. Deploy > Manage deployments > Edit > Version: New version > Deploy  (Access: Anyone).
  3. Web App URL ager moto thakle HTML e kichu change lagbe na (CENTRAL_BAKED already set).
  4. Site e: Profile Settings > "Central Password & Settings Sync" > 1) Test connection
     "Server version: v8" dekhale ready.
  v7 server diyeo kaj kore, kintu v8 chara onno browser theke password change e settings password lagte pare.

KI KI THIK HOYECHE
  * Image: Copy Image / PNG / PDF ekhon report er content width onujayi tight crop (pase blank nai).
  * Shob report preview (9xxx, 1xxx, DLR, Delay, MNP) Delay MNO sample er moto ek design, bright text,
    heading / important lekha colored.
  * Login/password: notun browser e server na pele ar "Create Account" dekhay na (Retry dekhay).
    Password change ekhon central e save hoy; fail hole pending thake ar auto retry kore.
  * Settings change fail hole ar harai na (disk e rakhe, 15-20 sec por retry).
  * Top bar e sync status pill: Synced / Not synced yet / Not connected.


CENTRAL CONTROL CODE EDITOR (build 20261207a)
  * Central Control > Apps Script code now has a password-protected editable editor.
  * Edit / Save Draft / Copy / Download / Restore actions ask for the existing Settings Password.
  * Validate performs a basic browser-side source check (balanced brackets/strings and required doGet/doPost).
  * Save Draft stores the edited source in this browser's localStorage only. It does NOT deploy to Google.
  * To activate: Download .gs (or Copy), paste into Apps Script, then Deploy > Manage deployments > Edit > New version > Deploy.
  * Restore original resets the editor to the Apps Script source bundled with this site.
  * Existing Settings Password is unchanged; no password was embedded or reset by this build.
