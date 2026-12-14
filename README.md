# Recomp Tracker for Android

This folder is the complete Android app version of the Recomp tracker. GitHub builds the installable APK for you, for free. You never need Android Studio.

## Get the APK (about 10 minutes, once)

1. Sign in at https://github.com (or create a free account).
2. Make a new repository: tap **+** → **New repository**, name it `recomp-tracker`, choose **Private**, then **Create repository**.
3. On the new repository page, tap **uploading an existing file**.
4. Unzip `RecompTracker-android.zip` on your computer and drag **everything inside the `recomp-app` folder** into the upload box: `assets`, `scripts`, `src`, `.github`, `capacitor.config.json`, `package.json`, `package-lock.json`, `.gitignore`, `README.md`. Then tap **Commit changes**.
   - Some computers hide folders that start with a dot. If `.github` did not upload, see "If the .github folder is missing" below.
5. Open the **Actions** tab. A run called **Build Android APK** starts by itself. Wait for the green tick (about 5 to 8 minutes).
6. Open the **Releases** section on the repository's main page (right side), open the newest **Recomp Tracker build**, and download **RecompTracker.apk**.
   - The APK is also attached to the run in the Actions tab, inside a zip.

## Install it on your phone

1. Open `RecompTracker.apk` on your Android phone (send it to yourself, or download it straight from GitHub on the phone).
2. Android asks to allow installs from this source: tap **Settings**, turn on **Allow from this source**, go back and tap **Install**.
3. Open **Recomp Tracker** from your home screen.

Google Play Protect may say the app is from an unknown developer. That is normal for apps you build yourself: tap **More details** → **Install anyway**.

## Update the app later

Replace `src/index.html` in the repository with the newest version of the tracker (upload it again and commit). GitHub builds a new APK automatically. Install it over the old one; your data stays on the phone.

## If the .github folder is missing

On the repository page tap **Add file** → **Create new file**, type the name `.github/workflows/build-apk.yml`, paste the contents of that file from the zip, and tap **Commit changes**. The build starts by itself.

## What is different from the claude.ai version

- Your data is saved on the phone. It does not sync with the copy on claude.ai.
- "Describe food to Claude" is off, because it only works inside Claude.
- Everything else works the same, including offline: fonts and libraries are packed inside the app.
- Alarms, timers and alerts ring while the app is open, like on the web.
