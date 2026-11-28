#!/usr/bin/env bash
# Builds CYBERSIGIL-android.apk (debug-signed, installable by sideloading).
# Needs: Node 20+, JDK 17, Android SDK (ANDROID_HOME) — GitHub's ubuntu runners have all three.
set -euo pipefail
cd "$(dirname "$0")"
VER=$(node -p "require('./package.json').version")

echo "[1/5] Building the interface..."
(cd ../frontend && npm install --no-audit --no-fund && npm run build)
rm -rf www && cp -r ../frontend/dist www

echo "[2/5] Installing Capacitor..."
npm install --no-audit --no-fund

echo "[3/5] Preparing the Android project..."
[ -d android ] || npx cap add android
MANIFEST=android/app/src/main/AndroidManifest.xml
# the server lives on your LAN over plain http:// — Android blocks that unless allowed
grep -q usesCleartextTraffic "$MANIFEST" || sed -i 's/<application/<application android:usesCleartextTraffic="true"/' "$MANIFEST"
GRADLE=android/app/build.gradle
sed -i "s/versionName \".*\"/versionName \"$VER\"/" "$GRADLE"
npx @capacitor/assets generate --android --iconBackgroundColor '#050505' --iconBackgroundColorDark '#050505' \
  --splashBackgroundColor '#050505' --splashBackgroundColorDark '#050505' || echo "(icon generation skipped)"
npx cap sync android

echo "[4/5] Compiling the APK..."
(cd android && chmod +x gradlew && ./gradlew --no-daemon assembleDebug)

echo "[5/5] Done"
cp android/app/build/outputs/apk/debug/app-debug.apk "CYBERSIGIL-android-$VER.apk"
echo "-> mobile/CYBERSIGIL-android-$VER.apk"
