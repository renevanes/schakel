#!/bin/bash
# Bouwt en ondertekent de Android-app (APK) rond de gebouwde site in dist/.
# Draait normaal in de workflow Publiceren (Android SDK via $ANDROID_HOME), via scripts/app-uitbrengen.mjs.
#
# Omgeving:
#   VERSION_CODE, VERSION_NAME   verplicht
#   NATIVE_LEVEL                 vult Updater.NATIVE_LEVEL in, in een kopie van de Java-code
#   KEYS_DIR                     map met release.p12 en env (KEYSTORE_PASS=...); standaard keys/
# Uitkomst: build/app/Schakel.apk
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT"
: "${VERSION_CODE:?}"; : "${VERSION_NAME:?}"
KEYS_DIR="${KEYS_DIR:-keys}"
[ -f "$KEYS_DIR/env" ] && . "$KEYS_DIR/env"
KEYSTORE="$KEYS_DIR/release.p12"; KEYSTORE_PASS="${KEYSTORE_PASS:?wachtwoord van de sleutel ontbreekt (keys/env)}"
[ -f dist/index.html ] || { echo "app-bouwen: eerst npm run build" >&2; exit 1; }
: "${ANDROID_HOME:?Android SDK niet gevonden (ANDROID_HOME)}"
BT="$ANDROID_HOME/build-tools/$(ls "$ANDROID_HOME/build-tools" | sort -V | tail -1)"
PLAT="$ANDROID_HOME/platforms/android-36"
[ -f "$PLAT/android.jar" ] || PLAT="$(ls -d "$ANDROID_HOME"/platforms/android-* | grep -E '/android-[0-9]+$' | sort -V | tail -1)"
JAR="$PLAT/android.jar"
echo "app-bouwen: build-tools $(basename "$BT"), $(basename "$PLAT")"

B=build/app; rm -rf "$B"; mkdir -p "$B/res" "$B/gen" "$B/classes" "$B/dex" "$B/assets/web" "$B/java"
cp -r dist/. "$B/assets/web/"
cp -r android/java/. "$B/java/"
if [ -n "${NATIVE_LEVEL:-}" ]; then
  sed -i -E "s/(static final int NATIVE_LEVEL = )[0-9]+;/\1${NATIVE_LEVEL};/" "$B/java/nl/esape/schakel/Updater.java"
  grep -q "NATIVE_LEVEL = ${NATIVE_LEVEL};" "$B/java/nl/esape/schakel/Updater.java"
fi

"$BT/aapt2" compile --dir android/res -o "$B/res/"
"$BT/aapt2" link -o "$B/unsigned.apk" -I "$JAR" --manifest android/AndroidManifest.xml \
  --version-code "$VERSION_CODE" --version-name "$VERSION_NAME" --replace-version \
  -A "$B/assets" --java "$B/gen" --min-sdk-version 24 --target-sdk-version 36 "$B"/res/*.flat
javac -nowarn --release 8 -cp "$JAR" -d "$B/classes" $(find "$B/java" "$B/gen" -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$B/dex" $(find "$B/classes" -name '*.class')
[ -f "$B/dex/classes.dex" ] || { echo "app-bouwen: d8 maakte geen classes.dex" >&2; exit 1; }
(cd "$B/dex" && zip -q -j ../unsigned.apk classes.dex)
"$BT/zipalign" -f -p 4 "$B/unsigned.apk" "$B/aligned.apk"
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-type PKCS12 --ks-key-alias release --ks-pass "pass:$KEYSTORE_PASS" --key-pass "pass:$KEYSTORE_PASS" \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --out "$B/Schakel.apk" "$B/aligned.apk"
"$BT/apksigner" verify "$B/Schakel.apk"
echo "app-bouwen: $B/Schakel.apk v$VERSION_NAME ($VERSION_CODE) $(stat -c %s "$B/Schakel.apk") bytes"
