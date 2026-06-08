# Pomodoro Drak

Desktop app สำหรับเปิดเว็บ `https://web-portfolio-gilt-eight.vercel.app` ด้วย Electron + electron-vite

## Requirement หลัก

- URL หลัก: `https://web-portfolio-gilt-eight.vercel.app`
- Domain ภายใน: `web-portfolio-gilt-eight.vercel.app`
- App ID: `com.drake.focus.timer`
- Target หลัก: Windows installer `.exe`
- macOS: `.zip`
- Linux: `AppImage`
- Auto update: GitHub Releases ผ่าน `electron-updater`
- Icon: `assets/icon.png`

## ติดตั้ง dependencies

```bash
npm install
```

## รันแบบ development

```bash
npm run dev
```

## Build ไฟล์ production

```bash
npm run build
```

ไฟล์ production ที่ได้จาก `electron-vite` จะอยู่ในโฟลเดอร์ `out/`

## สร้างไฟล์แจกจ่าย

```bash
npm run dist
```

ไฟล์ installer จะถูกสร้างในโฟลเดอร์ `release/`

## Build แยกตาม platform

```bash
npm run dist:win
npm run dist:mac
npm run dist:linux
```

หมายเหตุ: การ build ข้าม platform อาจต้องใช้ระบบปฏิบัติการหรือ tooling เฉพาะของ platform นั้น เช่น macOS ควร build บน macOS และ Linux `AppImage` ควร build บน Linux/CI เพื่อหลีกเลี่ยงปัญหา symlink permission บน Windows

## Publish ไป GitHub Releases

ตั้งค่า environment variable `GH_TOKEN` ก่อน แล้วรัน:

```bash
npm run publish
```

Repository ที่ตั้งไว้คือ:

```text
rratchapol/desktop-app-electron
```

## Auto Update

แอปใช้ `electron-updater` และจะตรวจ update เฉพาะตอนแอปถูก build/package แล้วเท่านั้น

ข้อควรรู้:

- Windows auto update ใช้ target `nsis`
- Linux auto update รองรับ `AppImage`
- macOS auto update ต้องใช้แอปที่ code sign แล้วจึงจะทำงานได้จริง
- โปรเจกต์นี้ตั้งค่า `code signing` เป็นยังไม่ใช้ ตาม requirement ปัจจุบัน

## การแก้ค่าหลัก

แก้ค่าหลักใน `src/main/index.js`

```js
const APP_URL = 'https://web-portfolio-gilt-eight.vercel.app'
const INTERNAL_HOSTNAME = 'web-portfolio-gilt-eight.vercel.app'
```

แก้ชื่อแอป, `appId`, target build และ GitHub Releases ได้ใน `package.json`

## Security

ค่าหลักของ `BrowserWindow`:

- `contextIsolation: true`
- `nodeIntegration: false`
- ใช้ `preload` สำหรับ API ที่จำเป็นเท่านั้น
- ลิงก์นอก domain หลักจะถูกเปิดด้วย browser ภายนอก
- DevTools ไม่ถูกเปิดใน production
