# Deployment Report

## Environment
- Node.js version: (ระบุเวอร์ชัน)
- OS: (ระบุ OS)
- Frontend: React + Vite (build แล้ว)
- Backend: Express.js

## Steps
1. ปรับ `.env` สำหรับ production
2. Build frontend: `npm run build`
3. Backend serve static: Express serve `frontend/dist`
4. รัน backend: `node backend/server.js`
5. Deploy: (ระบุวิธีที่เลือก)

## Security Checklist
- ไม่ expose `.env` หรือไฟล์ config สำคัญผ่าน public
- ใช้ CORS เฉพาะที่จำเป็น
- ตรวจสอบว่าไม่มี route ที่เปิดเผยข้อมูลสำคัญ
- อัปเดต dependencies ให้ปลอดภัย
- ใช้ HTTPS ใน production (ถ้า deploy จริง)