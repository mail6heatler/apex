# Apex

A gym, meal and body-recomposition tracker: weight, protein, calories, water, steps
and workouts, with history and streaks. It runs as an Android app built from this
repository — no Android Studio needed.

The app updates itself: when a new release is published, Apex offers it the next time
you open it.

## Releasing a new version

1. Change what you want in `src/index.html`.
2. Bump `version` in `package.json` (`1.0.0` → `1.0.1`).
3. Commit and push to `main`.

CI builds a signed APK and publishes it as release `v1.0.1`. Every phone running Apex
sees the update on its next launch. **The build fails on purpose if you forget step 2**,
because Android ignores an update whose version has not gone up.

`versionCode` is derived from that one version: `1.0.1` → `10001`.

## How the update works

| Part | Where |
| --- | --- |
| Checks GitHub, shows the dialog | `src/index.html` — look for `checkUpdate` |
| Downloads and opens the installer | `android/app/src/main/java/com/shourobh/apex/ApkUpdaterPlugin.java` |
| Permission to install | `REQUEST_INSTALL_PACKAGES` in `AndroidManifest.xml` |

On launch the app asks GitHub for the newest release, compares it with the version built
into the page, and if it is newer shows "Update Apex" with a download bar. Android then
asks you to confirm, as it does for any app. A failed check is silent: with no internet
Apex simply works as normal.

## The signing key

Every build is signed with one permanent key, kept in two repository secrets:

- `ANDROID_KEYSTORE_BASE64` — `apex-release.p12`, base64-encoded
- `ANDROID_KEYSTORE_PASSWORD`

**Keep a backup of `apex-release.p12`.** Android only installs an update signed with the
same key as the installed app. Lose the key and the only way forward is uninstalling,
which erases everything logged on the phone. The file is gitignored and must never be
committed.

## Your data

Everything lives on the phone, in the app's own storage. It does not sync anywhere.

Settings → Data has **📋 Copy my data**, which copies it all out as text, and
**📥 Restore from a backup**, which puts it back. Copy a backup before anything drastic:
uninstalling the app erases its storage, and no update can bring that back.

## Build it yourself

```
npm ci
npm run prepare-web     # writes www/ with libraries and fonts packed in
npx cap sync android
cd android && ./gradlew assembleRelease   # needs APEX_KEYSTORE + APEX_KEYSTORE_PASSWORD
```

Needs Node 24, Java 21 and the Android SDK (compileSdk 37).

## Layout

| Path | What it is |
| --- | --- |
| `src/index.html` | The whole app, one file |
| `scripts/prepare-web.mjs` | Builds `www/`: vendors the libraries and fonts, stamps in the version |
| `android/` | The native project: update plugin, manifest, signing config |
| `assets/` | Icon and splash images for `capacitor-assets` |
| `www/` | Build output, not committed |

## What is different from the claude.ai version

- Your data is saved on the phone. It does not sync with the copy on claude.ai.
- "Describe food to Claude" is off, because it only works inside Claude.
- Everything else works the same, including offline: fonts and libraries are packed in.
- Alarms, timers and alerts ring while the app is open, like on the web.
