# รายงานการ Deploy (Deployment Report)

## สภาพแวดล้อม (Environment)

- Node.js version: v22.11.0
- OS: Ubuntu 22.04 LTS (Linux 64-bit)
- Frontend: React + Vite (build แล้ว)
- Backend: Express.js

## ขั้นตอนการ Deploy (Steps)
1. สร้างไฟล์ `.env` สำหรับ production
2. Build frontend ด้วยคำสั่ง `npm run build` ในโฟลเดอร์ frontend
3. ปรับ backend ให้ serve static ไฟล์จาก `frontend/dist`
4. รัน backend ด้วยคำสั่ง `node server.js` ในโฟลเดอร์ backend
5. Deploy: (โปรดระบุวิธีที่เลือก เช่น VPS, Static Hosting ฯลฯ)

## รายการตรวจสอบความปลอดภัย (Security Checklist)
- ไม่มีการ expose ไฟล์ `.env` หรือไฟล์ config สำคัญผ่าน public
- ใช้ CORS เฉพาะ domain ที่จำเป็น
- ตรวจสอบว่าไม่มี route ที่เปิดเผยข้อมูลสำคัญ
- อัปเดต dependencies ให้เป็นเวอร์ชันล่าสุด
- ใช้ HTTPS ใน production (ถ้า deploy จริง)