# Prompt สำหรับสร้าง Desktop App ด้วย Electron + electron-vite

ช่วยสร้าง Desktop App ด้วย Electron + electron-vite สำหรับเปิดเว็บไซต์จาก URL ที่กำหนดไว้

## รายละเอียดโปรเจกต์

- ใช้ electron-vite เป็นโครงสร้างหลัก
- แอปจะทำหน้าที่เหมือน desktop wrapper สำหรับเปิด URL นี้:
  - `[ใส่ URL ของฉันตรงนี้]`
- เมื่อเปิดแอป ให้โหลด URL ดังกล่าวทันที
- รองรับ Windows เป็นหลัก และถ้าเป็นไปได้ให้รองรับ macOS/Linux ด้วย
- ต้องสามารถ build เป็นไฟล์ติดตั้งหรือไฟล์ executable เพื่อให้คนอื่นดาวน์โหลดไปใช้งานได้
- ใช้ electron-builder หรือเครื่องมือที่เหมาะสมสำหรับ package/distribution
- ตั้งชื่อแอปว่า:
  - `[ใส่ชื่อแอป]`
- ใส่ไอคอนแอปได้ โดยเตรียม path ไว้ให้เปลี่ยนภายหลัง
- ตั้งค่าหน้าต่างเริ่มต้น เช่น width 1200, height 800
- เปิดลิงก์ภายนอกด้วย browser ภายนอก ถ้า URL ไม่ใช่ domain หลักของแอป
- ป้องกัน security risk พื้นฐาน เช่น:
  - `contextIsolation: true`
  - `nodeIntegration: false`
  - `sandbox` ตามความเหมาะสม
- เพิ่ม loading state หรือ splash screen แบบง่าย ถ้าทำได้
- เพิ่มเมนู reload / back / forward / quit แบบพื้นฐาน
- ถ้าเว็บโหลดไม่ได้ ให้แสดงหน้าจอ error พร้อมปุ่ม retry
- เขียน README อธิบายวิธีติดตั้ง dependencies, run dev, build และ package app

## คำสั่งที่ควรรองรับ

```bash
npm install
npm run dev
npm run build
npm run dist
```

## ไฟล์ที่ต้องสร้างให้ครบ

กรุณาสร้างไฟล์ทั้งหมดที่จำเป็นให้ครบ เช่น:

- `package.json`
- `electron.vite.config.js` หรือไฟล์ config ที่เหมาะสม
- `src/main`
- `src/preload`
- `src/renderer` ถ้าจำเป็น
- config สำหรับ `electron-builder`
- `README.md`

## Structure โครงสร้างโปรเจกต์ Electron

โครงสร้างโปรเจกต์ที่ต้องการควรประมาณนี้:

```text
electron-url/
├── assets/
│   └── icon.ico
├── dist/
├── dist-electron/
├── release/
├── src/
│   ├── main/
│   │   └── index.js
│   ├── preload/
│   │   └── index.js
│   └── renderer/
│       ├── index.html
│       ├── src/
│       │   ├── main.js
│       │   └── style.css
│       └── package.json ถ้าจำเป็นตาม template
├── .gitignore
├── electron.vite.config.js
├── package.json
├── README.md
└── PROMPT.MD
```

### หน้าที่ของแต่ละส่วน

- `assets/`
  - เก็บไฟล์ icon ของแอป เช่น `.ico`, `.icns`, `.png`
- `src/main/index.js`
  - เป็น main process ของ Electron
  - สร้าง BrowserWindow
  - โหลด URL หลักของแอป
  - จัดการเมนู, window lifecycle, external links และ error handling
- `src/preload/index.js`
  - เป็น preload script
  - ใช้สื่อสารระหว่าง renderer กับ main process แบบปลอดภัยผ่าน `contextBridge` ถ้าจำเป็น
- `src/renderer/`
  - ใช้ทำหน้า loading, splash screen หรือ error screen
  - อาจไม่ต้องมี UI เยอะ เพราะแอปหลักโหลดจาก URL ภายนอก
- `electron.vite.config.js`
  - config สำหรับ electron-vite
  - แยก build ของ main, preload และ renderer
- `package.json`
  - เก็บ scripts เช่น `dev`, `build`, `dist`
  - เก็บ config ของ `electron-builder`
- `release/`
  - โฟลเดอร์ output หลัง build installer สำหรับแจกจ่าย
- `dist/` และ `dist-electron/`
  - โฟลเดอร์ build output ที่สร้างโดย Vite/electron-vite

### หมายเหตุเกี่ยวกับโครงสร้าง

- ให้แยก main process, preload process และ renderer process ออกจากกันชัดเจน
- URL หลักของแอปควรถูกเก็บไว้ในตัวแปรเดียว เช่น `APP_URL` เพื่อแก้ไขง่าย
- ถ้าต้องการเปลี่ยนชื่อแอป, icon, domain หลัก หรือขนาดหน้าต่าง ควรแก้ได้จาก config หรือ constant ด้านบนของไฟล์
- ไม่ควรเปิด `nodeIntegration` ใน renderer
- ควรใช้ `shell.openExternal()` สำหรับลิงก์ที่อยู่นอก domain หลัก

## ผลลัพธ์ที่ต้องการ

1. รัน dev แล้วเปิด desktop app ได้
2. build แล้วได้ไฟล์สำหรับแจกจ่ายให้ผู้ใช้ดาวน์โหลด
3. โค้ดอ่านง่าย แก้ URL / ชื่อแอป / icon ได้ง่าย

---

## Prompt แบบสั้นสำหรับใช้กับโปรเจกต์จริง

สร้าง Electron Desktop App ด้วย electron-vite ให้ฉัน

URL หลักของแอป: `[YOUR_URL]`

ชื่อแอป: `[APP_NAME]`

แพลตฟอร์มเป้าหมาย: Windows

Package manager: npm

ต้องการไฟล์ติดตั้งแบบ `.exe`

ใช้ electron-builder สำหรับ build/distribute

แอปนี้ต้องเปิด URL หลักทันทีเมื่อเริ่มทำงาน และทำตัวเหมือน desktop app สำหรับเว็บไซต์นี้

ช่วยสร้างโครงสร้างโปรเจกต์ทั้งหมด พร้อม config, security settings, build script, README และคำสั่งสำหรับ build เป็นไฟล์แจกจ่าย

---

## ขั้นตอนการทำงานทีละ Step

ให้ทำงานตามลำดับนี้ทีละขั้นตอน และตรวจสอบผลลัพธ์ของแต่ละขั้นก่อนเริ่มขั้นถัดไป

### Step 1: ตรวจสอบข้อมูลเริ่มต้นของโปรเจกต์

- ตรวจสอบชื่อแอปจากค่า `[APP_NAME]`
- ตรวจสอบ URL หลักจากค่า `[YOUR_URL]`
- ตรวจสอบ domain หลักของ URL เพื่อใช้แยกลิงก์ภายในกับลิงก์ภายนอก
- ตรวจสอบว่า target หลักคือ Windows และต้อง build เป็นไฟล์ `.exe`
- ถ้าข้อมูลสำคัญยังเป็น placeholder ให้ระบุชัดเจนว่าต้องแทนค่าก่อนเริ่ม build จริง

### Step 2: สร้างโครงสร้างโปรเจกต์ด้วย electron-vite

- สร้างโครงสร้างพื้นฐานของ Electron + electron-vite
- แยกไฟล์ตาม process หลัก:
  - `src/main/index.js`
  - `src/preload/index.js`
  - `src/renderer/`
- สร้างไฟล์ config หลัก:
  - `package.json`
  - `electron.vite.config.js`
  - `.gitignore`
  - `README.md`
- สร้างโฟลเดอร์สำหรับ asset และ output:
  - `assets/`
  - `release/`

### Step 3: ตั้งค่า package.json และ dependencies

- เพิ่ม dependencies ที่จำเป็นสำหรับ Electron
- เพิ่ม dev dependencies สำหรับ `electron-vite` และ `electron-builder`
- เพิ่ม scripts ที่ต้องใช้งาน:
  - `npm run dev`
  - `npm run build`
  - `npm run dist`
- ตั้งค่าชื่อแอป, version, description และ author ให้เหมาะสม
- ตั้งค่า `build` config สำหรับ `electron-builder`

### Step 4: ตั้งค่า electron-vite

- ตั้งค่า build สำหรับ main process
- ตั้งค่า build สำหรับ preload process
- ตั้งค่า renderer process ถ้าต้องใช้หน้า loading หรือ error screen
- ตรวจสอบ path output ให้สอดคล้องกับ `electron-builder`

### Step 5: เขียน main process

- สร้าง `BrowserWindow`
- ตั้งค่าหน้าต่างเริ่มต้น เช่น `width: 1200`, `height: 800`
- ตั้งค่า security พื้นฐาน:
  - `contextIsolation: true`
  - `nodeIntegration: false`
  - `sandbox: true` ถ้าเหมาะสมกับโครงสร้าง
  - ใช้ `preload` script
- โหลด URL หลักจากตัวแปรเดียว เช่น `APP_URL`
- จัดการ lifecycle ของ Electron เช่น `app.whenReady()`, `window-all-closed`, `activate`

### Step 6: จัดการ external links

- ตรวจสอบทุก navigation ที่เกิดขึ้นในแอป
- ถ้า URL อยู่ใน domain หลัก ให้เปิดในหน้าต่าง Electron เดิม
- ถ้า URL อยู่นอก domain หลัก ให้เปิดด้วย browser ภายนอกผ่าน `shell.openExternal()`
- ป้องกันการเปิด URL ที่ไม่ปลอดภัยหรือ protocol ที่ไม่ต้องการ

### Step 7: เพิ่มเมนูพื้นฐานของแอป

- เพิ่มเมนูหรือ shortcut สำหรับ:
  - Back
  - Forward
  - Reload
  - Force Reload
  - Quit
- ตรวจสอบว่าเมนูทำงานกับ `BrowserWindow` ปัจจุบันได้ถูกต้อง
- รองรับ shortcut พื้นฐานตามแพลตฟอร์ม

### Step 8: เพิ่ม loading และ error handling

- แสดง loading state หรือ splash screen ระหว่างโหลด URL ถ้าทำได้
- ถ้าเว็บโหลดไม่สำเร็จ ให้แสดงหน้า error
- หน้า error ต้องมีปุ่ม retry เพื่อโหลด URL ใหม่
- จัดการ event เช่น:
  - `did-start-loading`
  - `did-stop-loading`
  - `did-fail-load`

### Step 9: ตั้งค่า preload process

- สร้าง `src/preload/index.js`
- ใช้ `contextBridge` เฉพาะกรณีที่ renderer ต้องสื่อสารกับ main process
- ไม่ expose Node.js API ที่ไม่จำเป็น
- ถ้าไม่มี API ที่ต้อง expose ให้คง preload ไว้แบบ minimal และปลอดภัย

### Step 10: ตั้งค่า renderer process

- สร้างหน้า renderer สำหรับ loading/error screen ถ้าจำเป็น
- เขียน UI ให้เรียบง่ายและชัดเจน
- ไม่ใส่ logic ที่ต้องใช้ Node.js โดยตรงใน renderer
- ถ้าแอปโหลด URL ภายนอกโดยตรง ให้ renderer ทำหน้าที่เสริมเท่านั้น

### Step 11: ตั้งค่า icon และ app metadata

- เตรียม path สำหรับ icon เช่น `assets/icon.ico`
- ตั้งค่า icon ใน `BrowserWindow`
- ตั้งค่า icon ใน `electron-builder`
- ตั้งค่า app id เช่น `com.example.appname`
- ตั้งค่าชื่อไฟล์ installer และ output directory เป็น `release/`

### Step 12: ตั้งค่า build และ distribution

- ใช้ `electron-builder` สำหรับสร้างไฟล์แจกจ่าย
- ตั้งค่า target สำหรับ Windows เช่น:
  - `nsis`
  - `portable` ถ้าต้องการ
- ตรวจสอบว่า `npm run dist` สร้างไฟล์ `.exe` ได้
- แยกไฟล์ build output ออกจาก source code ด้วย `.gitignore`

### Step 13: เขียน README

- อธิบายว่าโปรเจกต์นี้คือ Desktop App สำหรับเปิด URL ที่กำหนด
- ระบุวิธีติดตั้ง dependencies:
  - `npm install`
- ระบุวิธีรัน development:
  - `npm run dev`
- ระบุวิธี build:
  - `npm run build`
- ระบุวิธีสร้างไฟล์แจกจ่าย:
  - `npm run dist`
- อธิบายวิธีเปลี่ยน URL, ชื่อแอป และ icon
- อธิบายว่าไฟล์ installer จะอยู่ในโฟลเดอร์ `release/`

### Step 14: ทดสอบการทำงาน

- รัน `npm install`
- รัน `npm run dev`
- ตรวจสอบว่าแอปเปิดขึ้นมาและโหลด URL หลักได้
- ทดสอบ reload, back, forward และ quit
- ทดสอบคลิกลิงก์ภายใน domain หลัก
- ทดสอบคลิกลิงก์ภายนอก domain หลักว่าถูกเปิดด้วย browser ภายนอก
- ทดสอบกรณี URL โหลดไม่ได้และปุ่ม retry

### Step 15: Build และตรวจสอบไฟล์แจกจ่าย

- รัน `npm run build`
- รัน `npm run dist`
- ตรวจสอบว่าได้ไฟล์ `.exe` ในโฟลเดอร์ `release/`
- ทดลองติดตั้งหรือเปิดไฟล์ที่ build แล้ว
- ตรวจสอบว่าแอปที่ build แล้วโหลด URL ได้เหมือนตอน dev

### Step 16: สรุปผลลัพธ์หลังทำเสร็จ

- ระบุไฟล์ที่สร้างหรือแก้ไข
- ระบุคำสั่งที่รันแล้วผ่าน
- ระบุ path ของไฟล์ installer ที่สร้างได้
- ระบุจุดที่ผู้ใช้สามารถแก้ค่าได้ เช่น `APP_URL`, app name, icon
- ถ้ามีข้อจำกัดหรือสิ่งที่ยังต้องทำต่อ ให้เขียนไว้ใน README หรือสรุปท้ายงาน
