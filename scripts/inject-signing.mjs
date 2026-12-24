// เพิ่ม release signingConfig เข้า android/app/build.gradle (ที่ Capacitor สร้างตอน build)
// อ่านค่าจาก environment (ตั้งใน GitHub Actions จาก secrets) → ใช้เซ็น AAB/APK รุ่น release
import fs from 'node:fs';

const p = 'android/app/build.gradle';
let g = fs.readFileSync(p, 'utf8');

// v8.3.18 ใส่ signingConfigs { debug } ไว้ก่อนแล้ว (กุญแจ APK ทดสอบ) → ต้องเพิ่ม release เข้าบล็อกเดิม ไม่ใช่ข้าม
const release = `
        release {
            storeFile file(System.getenv("KEYSTORE_PATH") ?: "release.keystore")
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias System.getenv("KEY_ALIAS")
            keyPassword System.getenv("KEY_PASSWORD")
        }`;
if (!/storeFile file\(System\.getenv\("KEYSTORE_PATH"\)/.test(g)) {
  g = /signingConfigs\s*\{/.test(g)
    ? g.replace(/signingConfigs\s*\{/, (m) => m + release)
    : g.replace(/android\s*\{/, (m) => m + `\n    signingConfigs {${release}\n    }`);
}

// เสียบ signingConfig ให้ buildTypes.release (ถ้ายังไม่มี)
if (!/signingConfig\s+signingConfigs\.release/.test(g)) {
  g = g.replace(/(buildTypes\s*\{[\s\S]*?release\s*\{)/, `$1\n            signingConfig signingConfigs.release`);
}

if (!/storeFile file\(System\.getenv\("KEYSTORE_PATH"\)/.test(g) || !/signingConfig\s+signingConfigs\.release/.test(g)) { console.error('error: release signing was not added to ' + p); process.exit(1); }
fs.writeFileSync(p, g);
console.log('injected release signingConfig into', p);
