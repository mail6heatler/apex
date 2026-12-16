# Apex for Android

Apex is a gym, meal and body-recomposition tracker: weight, protein, calories, water, steps and workouts, with history and streaks. This repository builds the installable Android APK for you on GitHub, for free. You never need Android Studio.

## Get the APK

Every push to `main` builds a new APK automatically.

1. Open the **Actions** tab. A run called **Build Android APK** starts by itself. Wait for the green tick (about 5 to 8 minutes).
2. Open the **Releases** section on the repository's main page (right side), open the newest **Apex build**, and download **Apex.apk**.
   - The APK is also attached to the run in the Actions tab, inside a zip.

## Install it on your phone

1. Open `Apex.apk` on your Android phone (send it to yourself, or download it straight from GitHub on the phone).
2. Android asks to allow installs from this source: tap **Settings**, turn on **Allow from this source**, go back and tap **Install**.
3. Open **Apex** from your home screen.

Google Play Protect may say the app is from an unknown developer. That is normal for apps you build yourself: tap **More details** → **Install anyway**.

## Update the app later

Replace `src/index.html` with the newest version of the tracker and commit. GitHub builds a new APK automatically. Install it over the old one; your data stays on the phone.

## Build it yourself

```
npm ci
npm run prepare-web     # writes www/ with libraries and fonts packed in
npx cap add android     # first time only
npx cap sync android
cd android && ./gradlew assembleDebug
```

Needs Node 24, Java 21 and the Android SDK. The GitHub workflow in `.github/workflows/main.yml` does all of this for you.

## Layout

| Path | What it is |
| --- | --- |
| `src/index.html` | The whole app, one file |
| `scripts/prepare-web.mjs` | Builds `www/` with vendored libraries and fonts, so the app works offline |
| `assets/` | Icon and splash images for `capacitor-assets` |
| `www/` | Build output, not committed |

## What is different from the claude.ai version

- Your data is saved on the phone. It does not sync with the copy on claude.ai.
- "Describe food to Claude" is off, because it only works inside Claude.
- Everything else works the same, including offline: fonts and libraries are packed inside the app.
- Alarms, timers and alerts ring while the app is open, like on the web.
