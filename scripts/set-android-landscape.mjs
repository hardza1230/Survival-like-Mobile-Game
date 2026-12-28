import fs from 'node:fs';

// @capacitor/assets 3.x wraps both adaptive-icon layers in a 16.7% inset.
// That is useful for a transparent foreground, but this project deliberately
// uses the complete square artwork as its foreground. The extra inset shrinks
// the artwork twice and exposes the launcher/theme colour as a dark border.
// Keep both layers edge-to-edge and let Android apply the device icon mask.
const adaptiveIcon = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`;
for (const iconName of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
  const iconPath = `android/app/src/main/res/mipmap-anydpi-v26/${iconName}`;
  if (!fs.existsSync(iconPath)) throw new Error(`Adaptive launcher icon not found: ${iconPath}`);
  fs.writeFileSync(iconPath, adaptiveIcon);
}

const manifest = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(manifest, 'utf8');
const activity = xml.match(/<activity\b[\s\S]*?>/);
if (!activity) throw new Error('Main activity tag not found');

let tag = activity[0];
if (/android:screenOrientation=/.test(tag)) {
  tag = tag.replace(/android:screenOrientation="[^"]*"/, 'android:screenOrientation="portrait"');
} else {
  tag = tag.replace('<activity', '<activity\n            android:screenOrientation="portrait"');
}
xml = xml.replace(activity[0], tag);
// Play pre-launch check (8.2.0): screenOrientation="portrait" makes Play infer a REQUIRED android.hardware.screen.portrait,
// which hides the app from devices without that feature (some tablets/desktops). Declare it optional.
if (!/android\.hardware\.screen\.portrait/.test(xml)) {
  xml = xml.replace(/<application\b/, '<uses-feature android:name="android.hardware.screen.portrait" android:required="false" />\n    <application');
}

// v8.3.257 สั่นเครื่องตอนคริหนัก/ล้มบอส (navigator.vibrate ใน WebView)
if (!/android\.permission\.VIBRATE/.test(xml)) {
  xml = xml.replace(/<application\b/, '<uses-permission android:name="android.permission.VIBRATE" />\n    <application');
}

// Deep-link intent filter สำหรับ Google OAuth callback (<appId>://login-callback · appId จาก capacitor.config.json · v8.1.166 com.oheart.mochimayhem)
// เพื่อให้หลังล็อกอิน Google ใน Custom Tab เด้งกลับเข้าแอปได้ (Capacitor App plugin จับ appUrlOpen)
const APP_ID = JSON.parse(fs.readFileSync('capacitor.config.json','utf8')).appId;
if (!xml.includes(`android:scheme="${APP_ID}"`)) {
  const deepLink = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="${APP_ID}" />
            </intent-filter>
        `;
  xml = xml.replace('</activity>', deepLink + '</activity>');
}
// AdMob (@capacitor-community/admob) needs the app id in the manifest or the app crashes on start.
// The id is public (it ships inside every app); keep in sync with ADMOB_APP_ID in game.js.
const ADMOB_APP_ID = 'ca-app-pub-6736744441157705~4936664616';
if (!/com\.google\.android\.gms\.ads\.APPLICATION_ID/.test(xml)) {
  const meta = `
        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${ADMOB_APP_ID}" />
        <meta-data android:name="com.google.android.gms.ads.DELAY_APP_MEASUREMENT_INIT" android:value="true" />
    `;
  if (!/<\/application>/.test(xml)) throw new Error('application tag not found');
  xml = xml.replace('</application>', meta + '</application>');
}
fs.writeFileSync(manifest, xml);

const activityPath = 'android/app/src/main/java/' + APP_ID.replace(/\./g, '/') + '/MainActivity.java';
fs.writeFileSync(activityPath, `package ${APP_ID};

import android.graphics.Color;
import android.content.pm.ActivityInfo;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        super.onCreate(savedInstanceState);
        applyImmersiveMode();
        scheduleImmersiveMode();
    }

    @Override
    public void onResume() {
        super.onResume();
        applyImmersiveMode();
        scheduleImmersiveMode();
    }

    private void scheduleImmersiveMode() {
        View decor = getWindow().getDecorView();
        decor.postDelayed(this::applyImmersiveMode, 80);
        decor.postDelayed(this::applyImmersiveMode, 400);
    }

    private void applyImmersiveMode() {
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            getWindow().setStatusBarContrastEnforced(false);
            getWindow().setNavigationBarContrastEnforced(false);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams attrs = getWindow().getAttributes();
            attrs.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(attrs);
        }
        View decor = getWindow().getDecorView();
        decor.setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY |
            View.SYSTEM_UI_FLAG_FULLSCREEN |
            View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
            View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION |
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        );
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            applyImmersiveMode();
            scheduleImmersiveMode();
        }
    }
}
`);

const stylesPath = 'android/app/src/main/res/values/styles.xml';
let styles = fs.readFileSync(stylesPath, 'utf8');
const fullscreenItems = `
        <item name="android:windowFullscreen">true</item>
        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>
        <item name="android:statusBarColor">@android:color/transparent</item>
        <item name="android:navigationBarColor">@android:color/transparent</item>
        <item name="android:windowDrawsSystemBarBackgrounds">true</item>
        <item name="android:windowActionModeOverlay">true</item>
        <item name="android:windowNoTitle">true</item>
        <item name="android:enforceStatusBarContrast">false</item>
        <item name="android:enforceNavigationBarContrast">false</item>`;
for (const styleName of ['AppTheme.NoActionBar', 'AppTheme.NoActionBarLaunch']) {
  const openTag = new RegExp(`(<style\\s+name="${styleName}"[^>]*>)`);
  if (!openTag.test(styles)) throw new Error(`Android style not found: ${styleName}`);
  styles = styles.replace(openTag, `$1${fullscreenItems}`);
}
fs.writeFileSync(stylesPath, styles);
console.log('Android: launcher artwork edge-to-edge + forced portrait + immersive edge-to-edge');
