# PEGASUS — JCU Utility Monitoring (jcu-web)

หน้าเว็บระบบ Utility Monitoring / EMS + HVAC ของโรงงาน JCU ( Vue 3 + Vite + Tailwind CSS v4 )
รองรับ 4 ภาษา: English / ไทย / 日本語 / 中文 · มีโหมดมืด (dark mode)

> **Frontend อย่างเดียว ไม่มี backend** — ข้อมูลทั้งหมด (ล็อกอิน, ผู้ใช้, อุปกรณ์, alarm, พลังงาน, แอร์ ฯลฯ)
> มาจาก mock ที่อยู่ใน `src/mock/` และเก็บสถานะชั่วคราวใน `sessionStorage` ของเบราว์เซอร์

## เริ่มใช้งาน

ต้องมี [Node.js](https://nodejs.org) 20.19 ขึ้นไป

```bash
npm install
npm run dev        # เปิด http://localhost:5173
```

ล็อกอินด้วย user ตัวอย่าง `admin`, `engineer`, `operator`, `viewer` หรือ `somchai` — รหัสผ่านอะไรก็ได้ (mock)

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `npm run dev` | dev server + hot reload |
| `npm run build` | build ไฟล์ production ไปที่ `dist/` |
| `npm run preview` | เปิดดูผล build |
| `npm run format` | จัดรูปแบบ `.js` / `.css` ด้วย Prettier |

ถ้าจะ deploy ใต้ path ย่อย (เหมือนตัวจริงที่อยู่ใต้ `/jcu-utility/`):

```bash
BASE_PATH=/jcu-utility/ npm run build          # macOS / Linux
$env:BASE_PATH="/jcu-utility/"; npm run build  # Windows PowerShell
```

## โครงสร้าง

```
src/
├─ main.js                 จุดเริ่มแอป (pinia, router, mount)
├─ App.vue                 เลือก layout ตาม route
├─ router/index.js         route ทั้งหมด + guard ตรวจสิทธิ์/ล็อกอิน
├─ views/                  หน้าจอหลัก 1 ไฟล์ต่อ 1 เมนู (+ โฟลเดอร์ย่อยของ component เฉพาะหน้า)
├─ components/
│  ├─ layout/              AppLayout, AppSidebar, AppHeader, UserMenu, LanguageMenu, ThemeToggle ...
│  ├─ base/                ปุ่ม, input, select, modal, toast, pagination ...
│  ├─ crud/                ตาราง CRUD (BaseDataTable, BaseCheckbox, BaseStatusBadge ...)
│  ├─ bms/                 component ของระบบ BMS (faceplate, chip สถานะ, chart, ring ...)
│  ├─ common/              AcOpsTable
│  └─ icons.js             ไอคอน SVG ทั้งหมด (ICON_PATHS + IconXxx)
├─ composables/            useI18n, useTheme, useToast, useConfirm, useCrudList, useCrudForm ...
├─ stores/                 Pinia stores: session, bms, bmsData, acops
├─ lib/                    logic ของระบบ: bms (ผังโรงงาน/อุปกรณ์), energy, bmsStatus, menu, permission, export ...
├─ mock/                   mock API + ข้อมูลจำลอง (mockDb = users/positions/departments, bmsMockApi = จำลองอุปกรณ์)
├─ api/                    http client (axios → /api/v1 เตรียมไว้), ApiError, createLazyApi
├─ i18n/
│  ├─ index.js             locale, translate(), setLocale()
│  └─ locales/             en.js · th.js · ja.js · zh.js  ← แก้ข้อความแต่ละภาษาที่นี่
└─ styles/
   ├─ main.css             Tailwind v4 (@theme: ฟอนต์, สี brand) + import ไฟล์อื่น
   ├─ base.css             style พื้นฐาน (body, scrollbar ...)
   ├─ components.css       class ของระบบ (.card, .btn, .tbl, .plan, .fp-* ...)
   ├─ global.css           style ที่ไม่อยู่ใน layer (dark theme tokens, ผัง 2D/3D, print)
   └─ fonts.css            Noto Sans, Sarabun, JetBrains Mono (self-hosted ผ่าน @fontsource)
```

### แก้ UI ตรงไหน

- **หน้าจอ / layout** → `src/views/*.vue`, `src/components/**/*.vue` (ใช้ Tailwind class ได้เลย)
- **สี brand / ฟอนต์** → `@theme` ใน `src/styles/main.css` (สี brand ตอนรันมีการ override ด้วย `<style id="brand-color">` ใน `index.html`)
- **โทนสีของสถานะ (ok / warn / alarm …) และ dark mode** → ตัวแปร `--st-*`, `--surface`, ... ใน `src/styles/global.css`
- **ข้อความ** → `src/i18n/locales/*.js`
- **เมนู / สิทธิ์** → `src/lib/menu.js`, `src/lib/permission.js`
- **ข้อมูลจำลอง** → `src/mock/`

### ต่อ backend จริงในอนาคต

ทุกหน้าคุยกับข้อมูลผ่าน API object ที่สร้างด้วย `createLazyApi(() => import('../mock/...'))`
(เช่น `src/api/department.js`, `src/api/acOps.js`, `src/stores/session.js`, `src/stores/bms.js`)
เปลี่ยนให้เรียก `axios` client ใน `src/api/http.js` (ตั้ง `baseURL` ไว้ที่ `/api/v1` แล้ว) โดยคง method เดิมไว้ หน้าจอไม่ต้องแก้

## หมายเหตุเรื่องที่มาของโค้ด

โปรเจกต์นี้สร้างคืนจากไฟล์ build ของ `https://tom-demo-01.proen.app.ruk-com.cloud/jcu-utility/`
(ไม่มี source code ต้นฉบับ) — template ของทุก component ถูกแปลงกลับเป็น `.vue` และตรวจแล้วว่า
ทั้ง 26 หน้าแสดงผลเหมือนตัวจริง (screenshot เทียบกันต่างไม่เกิน ~0.3% ซึ่งมาจากนาฬิกา/ค่าที่วิ่งอยู่)

สิ่งที่ยังต้องรู้:

- ชื่อตัวแปรภายในบางส่วนยังเป็นตัวอักษรสั้น ๆ (เช่น `M`, `Q`, `ue`) เพราะชื่อเดิมหายไปตอน build —
  ค่อย ๆ rename ตอนแก้แต่ละไฟล์ได้ (VS Code: F2)
- ชื่อไฟล์, component, composable, store, ข้อความทุกภาษา และ Tailwind class เป็นของจริงทั้งหมด

## เว็บออนไลน์ (GitHub Pages)

ทุกครั้งที่ push เข้า `main` ไฟล์ `.github/workflows/deploy-pages.yml` จะ build แล้วขึ้นเว็บให้อัตโนมัติที่
https://nattapol-iot.github.io/jcu-ems-web/

ตั้งค่าครั้งเดียวที่ repo: **Settings → Pages → Build and deployment → Source = GitHub Actions**
(บัญชี GitHub ฟรีใช้ Pages ได้เฉพาะ repo แบบ Public)

## ขึ้น Git

```bash
git init -b main
git add .
git commit -m "Initial import: PEGASUS JCU Utility Monitoring (frontend)"
git remote add origin <URL ของ repo>
git push -u origin main
```
