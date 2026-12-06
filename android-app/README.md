# Adarsh Enterprises CSC Toolkit — Android app

Package ID: `in.adarshenterprises.csctoolkit`

This Android app uses a Trusted Web Activity (TWA) to open the production CSC Toolkit website hosted on Cloudflare Workers:

`https://csc-toolkit--aapake-saath.ar5212773.workers.dev/`

The app therefore uses the same live website, Supabase authentication, user accounts, AI backend, and tools. It does not create a second user database.

## Build a test APK

1. Open this repository on GitHub.
2. Select **Actions**.
3. Select **Build CSC Toolkit Android APK**.
4. Click **Run workflow** (or wait for the build triggered by an Android app change).
5. When the run succeeds, open the run and download the `csc-toolkit-debug-apk` artifact.
6. Extract the ZIP and install `app-debug.apk` on an Android test phone.

The debug APK uses the application ID `in.adarshenterprises.csctoolkit.debug`. The release package ID remains `in.adarshenterprises.csctoolkit`.

## Full-screen verification

For verified full-screen TWA mode, Android requires a Digital Asset Links file at:

`https://csc-toolkit--aapake-saath.ar5212773.workers.dev/.well-known/assetlinks.json`

It must contain the exact package ID and SHA-256 signing-certificate fingerprint for the APK being installed. Do not use a guessed fingerprint. Until the correct file is published, Android Browser Helper may show the site in a browser Custom Tab rather than verified full-screen mode.

The debug build has its own debug signing certificate and package suffix. A Play Store release uses a different package/certificate identity and needs its own matching Digital Asset Links entry.

## Play Store release

A Play Store release needs a signed Android App Bundle (AAB), a securely backed-up release keystore, Play Console setup, privacy/Data safety declarations, content rating, screenshots, testing, and review. Never commit signing keys or passwords to GitHub. Publishing is subject to Google Play review.

## Website and offline behavior

The app opens the live website; it does not bundle all website source code. An internet connection is required for the live site, login, Google Sign-In, AI, and server-backed tools. Some website pages/resources may be available offline through the existing service worker cache.
