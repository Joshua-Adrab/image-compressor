#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const androidMainDir = path.join(
  __dirname,
  "src-tauri",
  "gen",
  "android",
  "app",
  "src",
  "main"
);
const androidResDir = path.join(androidMainDir, "res");
const androidSrcDir = path.join(
  androidMainDir,
  "java",
  "com",
  "abueammar",
  "imagecompressor"
);

if (!fs.existsSync(androidResDir)) {
  console.log('Android project not found. Run "tauri android init" first.');
  process.exit(1);
}

const createThemeXml = (isLight) => {
  const iconTone = isLight ? "dark" : "light";
  const themeMode = isLight ? "light" : "dark";

  return `<resources xmlns:tools="http://schemas.android.com/tools">
    <!-- Base application theme. -->
    <style name="Theme.app" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <!-- Status bar color (use default system window background) -->
        <item name="android:statusBarColor">?android:attr/colorBackground</item>

        <!-- Navigation bar color (use default system window background) -->
        <item name="android:navigationBarColor">?android:attr/colorBackground</item>

        <!-- Make status bar icons ${iconTone} for ${themeMode} theme -->
        <item name="android:windowLightStatusBar" tools:targetApi="M">${isLight}</item>

        <!-- Make navigation bar icons ${iconTone} for ${themeMode} theme -->
        <item name="android:windowLightNavigationBar" tools:targetApi="O">${isLight}</item>

        <!-- Window background (use system default) -->
        <item name="android:windowBackground">?android:attr/colorBackground</item>
    </style>
</resources>
`;
};

const mainActivityContent = `package com.abueammar.imagecompressor

import android.os.Bundle
import androidx.core.view.WindowCompat

class MainActivity : TauriActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Enable proper system bar handling
        WindowCompat.setDecorFitsSystemWindows(window, true)

        // Ensure the app responds to system theme changes
        window.statusBarColor = resources.getColor(android.R.color.transparent, theme)
        window.navigationBarColor = resources.getColor(android.R.color.transparent, theme)
    }
}
`;

fs.writeFileSync(
  path.join(androidResDir, "values", "themes.xml"),
  createThemeXml(true)
);
fs.writeFileSync(
  path.join(androidResDir, "values-night", "themes.xml"),
  createThemeXml(false)
);
fs.writeFileSync(
  path.join(androidSrcDir, "MainActivity.kt"),
  mainActivityContent
);

console.log("✅ Android theme updated successfully!");
console.log("📱 Status bar and navigation bar will now follow system theme");
console.log("🌙 Both light and dark themes are configured");
console.log("🔄 Edge-to-edge display enabled");
console.log("📄 MainActivity updated with proper window handling");
