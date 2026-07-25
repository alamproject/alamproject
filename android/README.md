# @LAM Project - Android Wrapper Project

Folder ini berisi project native Android (Gradle + Kotlin WebView) untuk aplikasi **@LAM Project (Generator Alamat Indonesia)**.

## Struktur Project Android
- `android/app/src/main/AndroidManifest.xml`: Konfigurasi Android App, Izin Internet, Overlay & WebView.
- `android/app/src/main/java/com/lamproject/alamatku/MainActivity.kt`: MainActivity WebView dengan bridge JavaScript untuk Salin Alamat & Toast Native.
- `android/app/build.gradle`: Konfigurasi dependensi Android SDK 34 & WebKit.
- `android/build.gradle`: Top-level build script Gradle.

## Cara Menggunakan di Android Studio
1. Buka **Android Studio**.
2. Pilih **Open an existing project**.
3. Navigasikan ke folder `android/`.
4. Jalankan pada Emulator Android atau Smartphone Fisik (USB Debugging).
5. Untuk Build APK / AAB: Pilih menu `Build > Build Bundle(s) / APK(s) > Build APK(s)`.
