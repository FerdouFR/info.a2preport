# Firebase setup — ITBL Report Operations

## Setup
1. Firebase Console → select project `itbl-central`.
2. Project settings → General → Web app: copy Web API Key and Project ID into Profile Settings → Firebase.
3. Authentication → Sign-in method → enable Email/Password. Add the test account in Authentication → Users.
4. Click **Send email (Firebase Auth)** in the Firebase panel to test a password-reset email.
5. Firestore Database → create a database. The editable rules panel in the website starts with a deny-by-default rules draft.

## Safe starter rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

These rules deny all browser access by default. Do not replace them with `allow read, write: if true`. If you need authenticated Firestore tests, add Firebase Authentication sign-in and narrowly scoped rules for the authenticated test user.

## Important: Firebase reset link vs ITBL password
The current ITBL website uses a custom password hash synchronized through the Central Apps Script. Firebase Authentication is a separate identity system. A Firebase Auth reset link resets a Firebase Authentication user's password only; it does **not** automatically reset the custom ITBL website password. The existing Forgot Password custom-code flow uses the configured Apps Script mail endpoint. To make Firebase itself reset the ITBL password, the site's sign-in/recovery system must be migrated to Firebase Authentication or a trusted server-side recovery function must be deployed. The Web API key is not a secret, but service-account credentials must never be placed in `index.html`.

The website's Firebase rules editor is password protected and saves a local draft only. Publishing rules is a separate action in Firebase Console → Firestore Database → Rules → Publish.
