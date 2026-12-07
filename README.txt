ITBL REPORT OPERATIONS — BUILD 20261208b
=======================================

GITHUB PAGES — ROOT-READY ZIP
This archive has index.html and all site assets directly at the ZIP ROOT. Do not upload the ZIP itself to GitHub.
1. Extract this ZIP on your computer.
2. Upload ALL extracted files to the root of your GitHub Pages repository. index.html must be beside README.txt and .nojekyll, not inside a nested site/ folder.
3. Include the hidden .nojekyll file.
4. Commit changes and wait for GitHub Pages deployment.
5. Open the canonical custom domain and press Ctrl+F5. Use one hostname consistently. github.io and your custom domain are different browser origins and do not share localStorage.

LOGIN
Same-origin tabs in one browser profile share the localStorage session. Logging out in one tab clears that shared session and signs out other same-origin tabs. Different browsers and browser profiles remain separate.

APPS SCRIPT
ITBL_Central_AppsScript.gs is included as a full source file. Deploy separately: Apps Script → paste the full file → Deploy → Manage deployments → Edit → New version → Deploy. A website-side code editor/test cannot deploy to Google automatically.

FIREBASE
Profile Settings includes Firebase Web API Key / Project ID settings and a password-protected editable Firestore rules draft. Saving the draft does not publish rules; copy and publish them in Firebase Console. Read FIREBASE_SETUP.md carefully: Firebase Auth reset links reset Firebase Auth accounts, not the website's separate custom ITBL password. The current custom Forgot Password email-code flow depends on the Apps Script email endpoint.

This archive is root-ready for GitHub Pages after extraction. Google Apps Script deployment and Firebase Console configuration are separate steps.
