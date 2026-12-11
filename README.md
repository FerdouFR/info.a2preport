# FRZ IT Solutions — v46
- FIX: logo, Bangladesh flag, favicon, hero AI image, robot-hand and services backgrounds and both fonts (Manrope + DM Sans) are now embedded INSIDE index.html / styles.css / privacy.html. They show on GitHub Pages even if the assets/ folder is missing or not uploaded, so nothing can turn into a broken image or fall back to the browser's heavy bold font.
- Upload at minimum: index.html, privacy.html, styles.css and all .js files (keep .nojekyll). The assets/ folder is still in the ZIP as a backup but is no longer required.
- Cache-busted to ?v=46.

# FRZ IT Solutions — v45 (final)
- No font flash on reload: Manrope + DM Sans are now hosted inside the site (assets/fonts, OFL licence) and preloaded, with font-display:block, so the wrong bold font never shows first. Google Fonts is no longer used.

# FRZ IT Solutions — v44
- Fonts restored to the original look (Manrope + DM Sans, display=swap, loaded from the page head so they appear right away). Brand title weight back to the original.
- Everything from v43 kept: images in assets/, hidden sensitive data, no Code.gs in the repo.

# FRZ IT Solutions — v43
- Brand text "FRZ IT Solutions / AI-READY SMART SOLUTIONS" no longer flashes or changes font: Google Fonts load from the page head with display=optional, and the starting text matches the published name.
- Front page images/backgrounds moved out of the 1.2 MB CSS/HTML into assets/ files → page and hero background render complete and fast on GitHub Pages; logo animation works.
- Sensitive data hidden from page source: Apps Script URLs, spreadsheet link, recovery emails and the embedded Code.gs are encoded. NOTE: a browser must still contact the Web App, so its URL can appear in DevTools → Network; passwords and Sheet data stay protected on the server.
- Do NOT upload Code.gs to GitHub — keep it only in Apps Script (it is not in this ZIP). The in-site "Apps Script code" editor has the final FRZ-SHEET-v40 code built in.

# FRZ IT Solutions — v42
- Central Sync → "Central Server URL" now has ✏ Edit (admin password) and 💾 Save beside it. Save tests the URL, saves it and shares it to every device.
- Code.gs unchanged: FRZ-SHEET-v40.

# FRZ IT Solutions — v41
- Removed the light flash/halo behind the company name next to the logo.
- "FRZ IT Solutions" and "AI-READY SMART SOLUTIONS" are brighter (more saturated gradient, bolder).
- Code.gs unchanged from v40 (FRZ-SHEET-v40) — no Apps Script redeploy needed if v40 is already deployed.

# FRZ IT Solutions — v40

## v40 — what changed (needs Code.gs `FRZ-SHEET-v40`)
- "Settings Locked" gate → Forgot password? now opens an email box. Nothing is sent until the full registered email (main OR optional) is typed and "Send reset code" is clicked. Same rule on the login page and Profile → Change password. Email is never pre-filled or shown; the server refuses requests without an email.
- Central / Main / Backup API status shown in every Forgot box, plus per-URL result after sending.
- Central Server URL is editable again: ✏ Edit → admin password → change → Save URL (v38 extra lock removed — it blocked editing).
- Header logo: animated glow halo behind it; animation is never switched off.

# Previous: v39

## v39 — what changed (needs Code.gs `FRZ-SHEET-v39`)
- Forgot password (login page + Settings Locked): no code is sent on click. You must type the full registered email (main OR optional); the code goes only to that email. The email is never pre-filled or shown.
- Both Forgot boxes show live API server status: Central / Main / Backup (ONLINE ms · version / OFFLINE) with Recheck.
- Letterhead: website + email line at the bottom removed (already in the header).
- Copyright: bright gradient text on a dark pill, readable at every moment of the animation; still editable in Company tab.
- Login + header logo: transparent background, animation always on (also with "reduce motion").

# Previous: v38

## v38 — what changed (needs Code.gs `FRZ-SHEET-v38`)
- Settings lock → Forgot password: choose Main email / Optional recovery email / Both; the message shows exactly which mail got the code.
- Central Sync → Central Server URL is locked; Edit / Save URL / Disconnect need the admin password (unlocked 5 min).
- Menu + click tracking (sheet `Click_Tracking`), joined with visitor IP. Visitor History → "Load menu & click stats": top IPs, top menus, top clicks, latest activity.
- Company tab: Google Maps link, LinkedIn link, footer copyright text (all published to the Contact section / footer). Copyright is now colourful.
- Company tab: A4 letterhead generator — write a letter (or leave blank) → Print / Save as PDF.
- ID card: PDF at CR80 card size (54×85.6 mm) + front.jpg + back.jpg.
- Logo animation no longer switched off by "reduce motion" on some phones/PCs; all files cache-busted `?v=38` so GitHub Pages serves the new CSS/JS.

# Previous: v37

## v37 — what changed
- **Code.gs is now `FRZ-SHEET-v37`** (new version number, so old deployments are detected correctly). The website now says exactly what is wrong, e.g. `old Code.gs (missing "saveIdCards") — paste FRZ-SHEET-v37 and deploy a New version`, instead of the misleading "paste the v23 code".
- **ID card** back side, signature and settings save through `saveIdCards` (needs v37 on the server). If a server is still old, your settings are kept in this browser and the PDF still downloads. Back-side website is `frz.itsolutions.cc.cd`.
- **ID card design** redrawn to the approved reference: bottom blue lines/shapes `#004aad`, grey band `#e6e6e6`, top diagonal, back header panel, text sizes.
- **Central Control** no longer flashes a blank profile page: the panel opens only after the data is loaded.
- **Publish (Company / Pages / FAQ)** shows the real reason per server (Central / Main / Backup) instead of staying on "waiting for sync".
- **Visitors / IP tracking**: summary cards, search + device filter, professional table (mobile = cards), plus new columns: Device Model, OS Version, Browser Version, Time Zone, Network. Old sheets get the new columns automatically.

## Deploy (every Apps Script project: Central, Main, Backup)
1. Open `apps-script/Code.gs` (or Central Control → Central Sync → Copy code), replace ALL code in Apps Script, Save.
2. Deploy → Manage deployments → ✏ Edit → Version: **New version** → Execute as **Me**, Access **Anyone** → Deploy.
3. In Central Control press **Test code on all URLs** — every URL must show `FRZ-SHEET-v37`.
Upload all other files to GitHub Pages (repository root) and press Ctrl+F5.

---
# FRZ IT Solutions — Website + Central Control (v23)

## 1. GitHub Pages: upload these files (from this zip)
- `index.html`, `privacy.html`, `app.js`, `maint.js` (new), `styles.css`
- `assets/` folder (logo, favicon, flag, images)
- `apps-script/Code.gs` (only so the Code editor in Central Sync can load it)
- `README.md` is optional.
Repository → Add file → Upload files → Commit. Settings → Pages → Branch `main` / root. After upload press Ctrl+F5 once.

## 2. Apps Script (NOT GitHub): paste `apps-script/Code.gs` into every project
Central/Main project and the Backup project (the Backup still runs the old FRZ-ADMIN-v9 code — that is why it shows "old Code.gs").
1. Replace all code with Code.gs → Save.
2. Run `setupFrz` once (Allow). This creates the hidden `Auth` tab and copies the old password into the sheet.
3. Deploy → Manage deployments → ✏ Edit → Version: **New version** → Execute as **Me**, Access **Anyone** → Deploy.
All projects must use the same spreadsheet. The Backup project needs edit access to that sheet.

## 3. What is new in v23
- **One password everywhere**: username, password hash and sessions live in the sheet (hidden `Auth` tab). Change the password on one browser and every browser/device is signed out and must use the new one (Central, Main and Backup all agree).
- **Live status**: every status (Central / Main / Backup / Google Sheet / sync) refreshes every 10 s while Central Control is open. Green = OK, amber = pending or old code, red = failed. Each URL line shows ping time, HTTP status, version, admin and sheet state. Every tab shows a sync pill (Connected / Pending sync / Failed / Offline).
- **Editable Main and Backup URL** fields with their own live status. Saving pushes them to the sheet so all devices switch.
- **Profile** auto-saves and auto-syncs (name, email, phone) with a live status. The Change photo option is removed. Username and password sit in the Administrator Login card.
- **Maintenance tool** (Central Control → 🛠️ Maintenance): when ON, a red scrolling "LIVE · MAINTENANCE" ticker appears at the top of every page (home and privacy) within ~30 s. It is a small script (`maint.js`), light on every page.
- Footer: © 2021-2027, slightly larger text. Layout tuned for phones, tablets and desktops (full-screen admin on phones, scrollable tabs, no iOS zoom on inputs).

## v23 changes
- Central Control opens as a small Administrator Login; sign in with **username or email**.
- Every save shows the live line `🌐 Central sync: ✓ connected / ◔ pending / ✕ failed`.
- Central URL, Main URL, Backup URL and the spreadsheet link are read-only until you press **✏ Edit** and enter the admin password (10 minutes).
- Server tests show the HTTP code (e.g. `HTTP 200 OK`), time and version.
- Central Sync → **📧 Forgot password · Test mail**: sends a test mail through Central / Main / Backup and shows which URL sent it and which mail received it. **Needs Code.gs v23 deployed (New version) in every Apps Script project.**
- **Test live deployment**: paste the Web App URL or Deployment ID, then test.
- Profile avatar no longer shows letters. Privacy Notice updated, smaller title.

## v23.1 — what to publish on GitHub (repository root)
Upload: `index.html`, `privacy.html`, `app.js`, `maint.js`, `code-gs.js`, `styles.css`, `.nojekyll`, the `assets/` folder and the `apps-script/` folder (only `Code.gs` inside). `README.md` is optional.
`.nojekyll` is a hidden empty file: if your file picker hides it, use Add file → Create new file, type `.nojekyll`, commit. Then Settings → Pages → Branch `main` / root, wait ~1 minute, Ctrl+F5.
Apps Script (NOT GitHub): open Central Sync → the code box already shows the latest Code.gs (v23) → 📋 Copy code → paste into every Apps Script project → Deploy → New version → click **🧪 Test code on all URLs**.

## v23.5
- Services are now managed in Central Control → 🧩 Services (edit, add, reorder, remove, favicon upload) and synced through the sheet's new **Services** tab. **Paste the new Code.gs into every Apps Script project and deploy a New version.**
- Status lines show live phases: connecting / pending / uploading / connected / failed, per tab.
- Contact tile: LANDPHONE 09678800809, larger tiles, smaller text. CEO title: Chief Executive Officer(CEO).


## v24 update notes
- Upload all files in this ZIP to GitHub Pages, preserving `assets/` and `apps-script/`.
- Replace Apps Script source with `apps-script/Code.gs`, Save, then Deploy → Manage deployments → Edit → New version → Deploy. Execute as Me; access Anyone.
- Profile and Company settings now include optional recovery email and trade-license fields. Save them from Central Control after deployment.
- Forgot Password sends the same 6-digit OTP to both registered addresses; it expires after 10 minutes.
- Copy notifications are best-effort browser copy-event alerts, rate-limited to one email alert per 30 minutes; screenshots, retyping and external tools cannot be reliably detected.
- Career deadline is informational; active jobs remain until Admin unpublishes them. Add application email and subject in each vacancy slot.
- Configure custom-domain DNS and HTTPS at the domain registrar and GitHub Pages separately.


## v28 update
- FAQ footer link is placed before Privacy Notice.
- FAQ and Privacy contact links are clickable and softly colored.
- Central Control includes an authenticated Optional Email test with separate connection and delivery status.
- Forgot-password recovery continues to send the same reset code to both saved recovery addresses. Deploy the updated `apps-script/Code.gs` as a new Apps Script version for backend changes.

## v29 update — FAQ / Visitors motion and CEO publishing
- FAQ and Visitors shortcuts are available in the main navigation and use subtle motion with click feedback.
- The visitor counter in the footer is the Visitors destination.
- Central Control → Company now includes a CEO / Management message editor, company future direction, preview, and a Publish checkbox. Save company publishes the fields to the shared Settings sheet; the public section appears only when enabled.
- The Apps Script API version is updated to FRZ-SHEET-v25. Replace the existing `apps-script/Code.gs` (or root `code-gs.js`) in the existing Main and Backup Apps Script projects, then deploy each as a new version. Both projects must use the same spreadsheet and shared Auth tab.
- Profile → Optional recovery email is stored as `PROFILE_OPTIONAL_EMAIL`. Forgot-password requests send the same 6-digit OTP to the configured primary and optional addresses. Central Sync → Test Optional Email tests the optional recipient and displays connection/delivery status. This requires the deployed Apps Script to execute as the owner, Anyone access, and MailApp authorization.
- Do not paste a new Apps Script deployment URL unless it is the `/exec` URL from the deployment that contains this Code.gs.


## v30 — editable public FAQ & Privacy + GitHub asset reliability
- Central Control → FAQ & Privacy lets an administrator add, edit, remove and publish FAQ items and the Privacy Notice. Content is stored in the shared Google Sheet tab `Public_Content` and is read by the public pages across browsers/devices.
- `Test Public_Content sheet` performs a write/read test against that tab. Central Sync still includes the existing `Sync_Test` table test.
- `apps-script/Code.gs` is the complete backend source, updated to `FRZ-SHEET-v26`; the same source is embedded as a text payload in `code-gs.js` for the in-site editable code editor (it is not executed in the visitor browser).
- FAQ cards have subtle press/open motion. Logo, favicon and Bangladesh flag use repository-relative `assets/` files instead of oversized inline data URLs.
- GitHub Pages: upload the full ZIP contents to repository root, including `.nojekyll`, `assets/`, `apps-script/Code.gs`, `code-gs.js`, `app.js`, `styles.css`, `index.html`, and `privacy.html`.
- Apps Script: replace code in Central, Main and Backup projects with `apps-script/Code.gs`, run `setupFrz()` only if initial setup is needed, then deploy a New version (Execute as Me, Anyone). Do not create a new spreadsheet; all deployments must point to the same spreadsheet.
\n\n## v31 update\n- Removed FAQ and Visitors links from the top navigation only; footer links remain.\n- Added explicit FAQ, Privacy Notice, and Apps Script deployment status indicators in Central Control.\n- FAQ/Privacy save now performs a central read-back verification before showing CONNECTED.\n- Added a manual Central/Main/Backup connection check.\n
## v32 asset and background recovery
- Embedded the logo, favicon, Bangladesh flag, and homepage AI artwork directly in HTML as data URIs.
- Embedded robot-hand background on all off-white content sections and the Privacy page.
- Restored the Services section's AI artwork background with a more visible overlay.
- Added cache-busting query versions to CSS and app JavaScript.
- Retained the assets folder as source copies; embedded assets are the runtime fallback.


## v33 — URL, publishing verification and GitHub Pages artwork
- Internal menu/section links scroll without adding `#menu` fragments to the address bar; the canonical page URL remains visible.
- Restored and styled the homepage support statement directly beneath the slogan.
- CEO publishing now writes to each configured Apps Script endpoint and verifies public read-back from every endpoint before displaying PUBLISHED / CONNECTED. A mismatch is shown as a failure, not a false success. All deployments must still use the same Google Sheet.
- CEO public content is refreshed on already-open pages as part of the live public-directory check.
- Logo, Bangladesh flag, robotic-hand background and Services background load from the repository `assets/` directory. Keep the full `assets/` folder when uploading to GitHub Pages.
- The robotic-hand artwork is brighter, and the Services artwork uses a stronger visible image overlay.

## v34 — self-contained homepage visuals and clearer service statements
- Homepage company logo and Bangladesh flag are embedded directly in `index.html`, so these header assets do not depend on relative asset-path resolution.
- Robotic-hand and Services backgrounds are embedded as optimized WebP data URIs in `styles.css`; they remain available on GitHub Pages and do not disappear because of an `assets/` path issue.
- Robotic-hand background brightness and contrast are gently increased; Services background overlay is lighter so the artwork remains visible.
- Homepage supporting paragraph is forced visible with a colorful accent treatment. The feature row now shows AI-READY, CLIENT-FIRST, RESPONSIBLE DELIVERY, and BUSINESS SUPPORT.
- Cache-busting version updated to v34. Upload the full ZIP contents to the GitHub Pages repository root.


## v35 — homepage copy refinement and animated trade-license panel
- Reduced the homepage supporting statement typography while retaining the complete wording and colourful gradient treatment.
- Added a subtle animated glow and light sweep to the Company trade-license panel.
- Added colourful text accents to the license number and supporting company details.
- Motion respects reduced-motion accessibility preferences.

## v36 update
- **Company publish fixed**: saving now writes to Central / Main / Backup one by one and compares each read-back with what that server itself saved (text is trimmed/cleaned by the server, which used to cause the false "read-back did not match"). If only the Backup is old or uses another sheet, the site is still published on Central and the message names the server to fix.
- **Career**: job cards are off-white with colourful text, title and "View job details ↗" button open the job link (http:// or https://, bare domains get https://). Links typed in Responsibilities are clickable.
- **Clients**: the client website field is a clickable link (http/https) on the public page.
- **📄 Pages tab**: edit the top menu (rename, order, show/hide, add links), the text of each section and the background (colour or image + overlay) of every section, the Privacy page, header and footer. Published through the sheet to every browser, device and page (`site.js`).
- **🪪 Employees → ID Card**: choose an employee, add email / phone / blood group (stored in the admin-only `Employee_Cards` sheet tab), download a front + back PDF, or one PDF for all employees. Signature and back-side address are editable.
- Footer now reads "Copyright © 2021-2027 FRZ IT Solutions. All Rights Reserved."
- Upload new files: `site.js`, `idcard.js`, `pages-admin.js` as well. **Paste the new `apps-script/Code.gs` (FRZ-SHEET-v28) into Central, Main and Backup and deploy a New version.**
