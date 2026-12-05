#!/bin/bash
set -e
npm install
mkdir -p ~/.android && cp debug.keystore ~/.android/debug.keystore
npx cap add android
mkdir -p android/app/src/main/res/values-ar android/app/src/main/res/drawable
cat > android/app/src/main/res/values-ar/strings.xml <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<resources>
  <string name="app_name">مقاول برو</string>
  <string name="title_activity_main">مقاول برو</string>
</resources>
XML
find android/app/src/main/res -name 'splash*.png' -delete
cp resources/splash.png android/app/src/main/res/drawable/splash.png
rm -rf android/app/src/main/res/mipmap-anydpi-v26
for d in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
  cp resources/icons/$d/ic_launcher.png android/app/src/main/res/mipmap-$d/ic_launcher.png
  cp resources/icons/$d/ic_launcher_round.png android/app/src/main/res/mipmap-$d/ic_launcher_round.png
done
sed -i 's/minSdkVersion = .*/minSdkVersion = 26/' android/variables.gradle
npx cap sync android
cd android && chmod +x gradlew && ./gradlew assembleDebug
