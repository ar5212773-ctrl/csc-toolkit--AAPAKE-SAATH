# CSC Toolkit Android app

Package ID: `in.adarshenterprises.csctoolkit`

This project wraps the live CSC Toolkit PWA in an Android Trusted Web Activity (TWA) using Google's Android Browser Helper.

## Build a test APK

1. Open the repository on GitHub.
2. Select **Actions**.
3. Select **Build CSC Toolkit Android APK**.
4. Click **Run workflow** and confirm.
5. When the run succeeds, open the run and download the `csc-toolkit-debug-apk` artifact.
6. Extract the ZIP and install `app-debug.apk` on an Android test phone.

The debug APK uses a debug application ID ending in `.debug`. The Play Store package ID remains `in.adarshenterprises.csctoolkit`.

## Important: website verification is not configured yet

A TWA needs a Digital Asset Links file at:

`https://ar5212773-ctrl.github.io/.well-known/assetlinks.json`

The current website is a GitHub Pages **project site** under the path `/csc-toolkit--AAPAKE-SAATH/`. A `.well-known/assetlinks.json` file inside this repository would be served under that project path, not at the origin-root URL required by Android. Therefore, the first test build may open in a browser Custom Tab rather than verified full-screen TWA mode.

Before Play Store release, connect a custom domain to the website or arrange an origin-root GitHub Pages site, then publish the correct `assetlinks.json` containing the Play App Signing SHA-256 fingerprint. Do not put a guessed fingerprint in that file.

## Play Store release

New Google Play apps must be uploaded as a signed Android App Bundle (AAB), not just a debug APK. Create and securely back up a release keystore. Never commit the keystore or passwords to GitHub. Configure repository Actions secrets before adding the signed-release workflow.

Also complete Play Console app content, privacy policy, Data safety, content rating, app access instructions, screenshots, and required testing/review declarations. Publishing is subject to Google's review and is not guaranteed.

## Website and offline behavior

The Android package displays the live website. It does not bundle all website source code. Online login, AI, payments, and server-backed tools need an internet connection. The website's service worker controls which pages/resources may be available offline.
