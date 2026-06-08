# รายละเอียดที่ต้องตอบก่อนเริ่มทำโปรเจกต์

ไฟล์นี้ใช้รวมคำถามและจุดที่ยังต้องตัดสินใจ ก่อนสร้าง Desktop App ด้วย Electron + electron-vite

## 1. ข้อมูลหลักของแอป

### 1.1 URL หลักของแอปคืออะไร?

ตอบ: https://web-portfolio-gilt-eight.vercel.app

```text
[ใส่ URL จริง]
```

### 1.2 ชื่อแอปที่ต้องการใช้คืออะไร?

ตอบ: Pomodoro Drak

```text
[ใส่ชื่อแอป]
```

### 1.3 ต้องการ app id / package id เป็นอะไร?

ตัวอย่าง:

```text
com.company.appname
```

ตอบ: -

```text
[ใส่ app id]
```

## 2. Domain และลิงก์ภายนอก

### 2.1 Domain หลักที่ถือว่าเป็นลิงก์ภายในคือ domain อะไร?

ตัวอย่าง:

```text
example.com
```

ตอบ: vercel.app

```text
[ใส่ domain หลัก]
```

### 2.2 มี subdomain ที่ต้องถือว่าเป็นลิงก์ภายในด้วยไหม?

ตัวอย่าง:

```text
app.example.com
api.example.com
www.example.com
```

ตอบ: ไม่มี

```text
[ใส่ subdomain ที่อนุญาต หรือไม่มี]
```

### 2.3 ถ้าผู้ใช้คลิกลิงก์นอก domain หลัก ต้องการให้ทำอย่างไร?

ตัวเลือก:

- เปิดด้วย browser ภายนอก
- บล็อกไม่ให้เปิด
- เปิดใน Electron window เดิม

ตอบ: เปิดด้วย browser ภายนอก

```text
[เลือกวิธีที่ต้องการ]
```

## 3. Platform และไฟล์สำหรับแจกจ่าย

### 3.1 ต้องการรองรับ platform ไหนบ้าง?

ตัวเลือก:

- Windows เท่านั้น
- Windows + macOS
- Windows + macOS + Linux

ตอบ: Windows + macOS + Linux

```text
[เลือก platform]
```

### 3.2 สำหรับ Windows ต้องการไฟล์แบบไหน?

ตัวเลือก: Installer และ Portable

- Installer `.exe` แบบติดตั้ง
- Portable `.exe` เปิดใช้ได้ทันที
- ทั้ง Installer และ Portable

ตอบ: .exe แบบติดตั้ง

```text
[เลือกชนิดไฟล์]
```

### 3.3 ต้องการ auto update ในอนาคตไหม?

ตัวเลือก:

- ยังไม่ต้องการ
- ต้องการ แต่ทำภายหลัง
- ต้องการตั้งแต่เวอร์ชันแรก

ตอบ: ต้องการตั้งแต่เวอร์ชันแรก

```text
[เลือกคำตอบ]
```

## 4. Icon และ Branding

### 4.1 มีไฟล์ icon แล้วหรือยัง?

ตอบ: มี

```text
[มี / ยังไม่มี]
```

### 4.2 ถ้ามี icon แล้ว path อยู่ที่ไหน?

ตัวอย่าง:

```text
assets/icon.ico
```

ตอบ: assets/icon.png

```text
[ใส่ path icon]
```

### 4.3 ต้องการชื่อไฟล์ installer เป็นอะไร?

ตัวอย่าง:

```text
MyApp-Setup-1.0.0.exe
```

ตอบ: Drake.Focus.Timer.Setup.1.0.0

```text
[ใส่ชื่อไฟล์ที่ต้องการ หรือให้ระบบตั้งอัตโนมัติ]
```

## 5. หน้าต่างแอป

### 5.1 ขนาดหน้าต่างเริ่มต้นต้องการเท่าไหร่?

ค่าเริ่มต้นที่เสนอ:

```text
width: 1200
height: 800
```

ตอบ: width: 1200 height: 800

```text
[ใส่ขนาดที่ต้องการ]
```

### 5.2 ต้องการให้เปิดแบบ fullscreen หรือ maximized ไหม?

ตัวเลือก:

- หน้าต่างปกติ
- Maximized
- Fullscreen

ตอบ: หน้าต่างปกติ

```text
[เลือกโหมด]
```

### 5.3 ต้องการให้ผู้ใช้ resize หน้าต่างได้ไหม?

ตอบ: ได้

```text
[ได้ / ไม่ได้]
```

## 6. Loading และ Error Screen

### 6.1 ต้องการ splash screen หรือ loading screen ไหม?

ตอบ: ไม่ต้องการ

```text
[ต้องการ / ไม่ต้องการ]
```

### 6.2 ถ้าเว็บโหลดไม่ได้ ต้องการข้อความ error ว่าอะไร?

ตอบ: ติดต่อ admin

```text
[ใส่ข้อความ error ที่ต้องการ หรือให้ใช้ค่าเริ่มต้น]
```

### 6.3 ต้องการปุ่ม retry บนหน้า error ไหม?

ตอบ: ต้องการ

```text
[ต้องการ / ไม่ต้องการ]
```

## 7. Menu และ Shortcut

### 7.1 ต้องการให้มีเมนูบนแอปไหม?

ตอบ: มี

```text
[ต้องการ / ไม่ต้องการ]
```

### 7.2 เมนูที่ต้องการมีอะไรบ้าง?

ตัวเลือก:

- Back
- Forward
- Reload
- Force Reload
- Quit
- Toggle DevTools

ตอบ: Quit

```text
[ใส่เมนูที่ต้องการ]
```

### 7.3 ต้องการเปิด DevTools ใน production ได้ไหม?

ตอบ: ไม่ได้

```text
[ได้ / ไม่ได้]
```

## 8. Security และ Permission

### 8.1 เว็บไซต์ต้องใช้ permission อะไรเป็นพิเศษไหม?

ตัวอย่าง:

- Camera
- Microphone
- Location
- Notifications
- Clipboard

ตอบ: Clipboard

```text
[ใส่ permission ที่ต้องใช้ หรือไม่มี]
```

### 8.2 ต้องการจำ login/session ของผู้ใช้ไว้ไหม?

ตอบ: ต้องการ

```text
[ต้องการ / ไม่ต้องการ]
```

### 8.3 ต้องการจำ cache/cookie ระหว่างเปิดแอปครั้งต่อไปไหม?

ตอบ: ต้องการ

```text
[ต้องการ / ไม่ต้องการ]
```

## 9. README และเอกสาร

### 9.1 README ต้องการภาษาอะไร?

ตัวเลือก:

- ภาษาไทย
- ภาษาอังกฤษ
- ไทย + อังกฤษ

ตอบ: ภาษาไทย

```text
[เลือกภาษา]
```

### 9.2 ต้องการให้ README มีวิธี upload ไฟล์ `.exe` เพื่อแจกจ่ายด้วยไหม?

ตอบ: ต้องการ

```text
[ต้องการ / ไม่ต้องการ]
```

## 10. จุดที่ยังไม่แน่ใจเพิ่มเติม

ถ้ามี requirement อื่นที่ยังไม่ได้ระบุ ให้เขียนเพิ่มตรงนี้

ตอบ: -

```text
[รายละเอียดเพิ่มเติม]
```

---

## 11. คำถามเพิ่มเติมหลังตรวจ detail.md

ส่วนนี้คือจุดที่ยังอาจติดปัญหาตอนเริ่ม implement หรือ build จริง กรุณาตอบเพิ่มก่อนเริ่มทำโปรเจกต์

### 11.1 ต้องการใช้ app id เป็นอะไร?

ตอนนี้ตอบไว้เป็น `-` แต่ `electron-builder` ควรมี `appId` ชัดเจน

ตัวอย่างที่แนะนำ:

```text
com.drake.focus.timer
```

ตอบ: com.drake.focus.timer

```text
[ใส่ app id ที่ต้องการ]
```

### 11.2 Domain หลักควรเป็น `vercel.app` ทั้งหมด หรือเฉพาะเว็บนี้?

ตอนนี้ตอบว่า `vercel.app` ซึ่งจะถือว่าเว็บอื่นบน Vercel เป็นลิงก์ภายในด้วย อาจกว้างเกินไป

ตัวเลือกที่แนะนำ:

```text
web-portfolio-gilt-eight.vercel.app
```

ตอบ: web-portfolio-gilt-eight.vercel.app

```text
[ใส่ domain ที่ต้องการให้ถือว่าเป็นลิงก์ภายใน]
```

### 11.3 Auto update จะใช้ช่องทางไหนสำหรับปล่อยไฟล์อัปเดต?

ถ้าต้องการ auto update ตั้งแต่เวอร์ชันแรก ต้องมีที่เก็บ release file

ตัวเลือก:

- GitHub Releases
- Server ส่วนตัว
- S3 / Cloudflare R2
- ยังไม่แน่ใจ ให้เตรียมโครงไว้ก่อน

ตอบ: GitHub Releases

```text
[เลือกช่องทาง auto update]
```

### 11.4 ถ้าใช้ GitHub Releases สำหรับ auto update ให้ใช้ repository อะไร?

ตัวอย่าง: 

```text
username/repository-name
```

ตอบ: https://github.com/rratchapol/desktop-app-electron.git

```text
[ใส่ GitHub repository หรือยังไม่มี]
```

### 11.5 ต้องการ code signing สำหรับ Windows/macOS ไหม?

ถ้าต้องการแจกจ่ายจริงบน macOS และ Windows โดยลด warning จากระบบ อาจต้องใช้ certificate

ตัวเลือก:

- ยังไม่ต้อง code sign
- ต้องการ code sign เฉพาะ Windows
- ต้องการ code sign เฉพาะ macOS
- ต้องการ code sign ทั้ง Windows และ macOS

ตอบ: ยังไม่ต้อง code sign

```text
[เลือกคำตอบ]
```

### 11.6 สำหรับ macOS ต้องการ build เป็นไฟล์แบบไหน?

ตัวเลือก:

- `.dmg`
- `.zip`
- ทั้ง `.dmg` และ `.zip`

ตอบ: .zip

```text
[เลือกชนิดไฟล์สำหรับ macOS]
```

### 11.7 สำหรับ Linux ต้องการ build เป็นไฟล์แบบไหน?

ตัวเลือก:

- `AppImage`
- `.deb`
- `.rpm`
- `AppImage` + `.deb`

ตอบ: AppImage

```text
[เลือกชนิดไฟล์สำหรับ Linux]
```

### 11.8 ไฟล์ icon มีอยู่จริงในโปรเจกต์แล้วหรือยัง?

ตอนนี้ระบุ path เป็น `assets/icon.png` ต้องตรวจว่าไฟล์อยู่จริง และอาจต้องเตรียม `.ico` สำหรับ Windows กับ `.icns` สำหรับ macOS

ตอบ: มีอยู่จริงแล้ว

```text
[มีอยู่จริงแล้ว / ยังไม่มี / ต้องให้สร้าง placeholder ก่อน]
```

### 11.9 Permission `Clipboard` ต้องการให้ทำอะไร?

Clipboard อาจเป็นแค่การ copy/paste ปกติในเว็บ หรืออาจต้องขอสิทธิ์พิเศษผ่าน Electron

ตัวอย่าง:

- ให้ผู้ใช้ copy/paste ข้อความปกติ
- เว็บต้องเขียนข้อมูลลง clipboard
- เว็บต้องอ่านข้อมูลจาก clipboard

ตอบ: ให้ผู้ใช้ copy/paste ข้อความปกติ

```text
[อธิบายการใช้งาน Clipboard]
```

### 11.10 ต้องการให้แอปเปิด URL เดิมทุกครั้ง หรือจำหน้าล่าสุดที่ผู้ใช้เปิดค้างไว้?

ตัวเลือก:

- เปิด URL หลักทุกครั้ง
- จำหน้าล่าสุด

ตอบ: เปิด URL หลักทุกครั้ง

```text
[เลือกคำตอบ]
```
