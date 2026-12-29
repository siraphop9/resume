# Portfolio ของ Siraphop

เว็บแสดงผลงาน สร้างด้วย Next.js 16 (App Router), Tailwind CSS 4, MongoDB และ Cloudinary

## เริ่มใช้งาน

```bash
npm install
cp .env.example .env.local   # แล้วใส่ค่าให้ครบ
npm run dev
```

## โครงสร้าง

```
src/
├── app/
│   ├── (site)/        หน้าสาธารณะ: หน้าแรก (ผลงานและเรซูเม่อยู่ในนี้), projects/<slug>, resume, contact
│   ├── admin/         หน้าล็อกอินและแดชบอร์ด
│   └── api/           route handlers
├── components/
│   ├── admin/         modal และตัวอัปโหลดรูปของแอดมิน
│   ├── layout/        Navbar, Footer
│   └── projects/      โลโก้แอป และตารางโปรเจกต์จากฐานข้อมูล
├── config/site.ts     โซเชียลและทักษะ
├── content/showcase.ts  โปรเจกต์เด่น (LinkDonate, Happy Write)
├── lib/               ฟังก์ชันที่ใช้ได้ทั้ง client และ server
├── server/            โค้ดฝั่ง server เท่านั้น: ฐานข้อมูล, session, Cloudinary
├── types/             type ที่ใช้ร่วมกัน
└── proxy.ts           กันหน้า /admin/dashboard
```

## เพิ่มโปรเจกต์

- **โปรเจกต์ทั่วไป** เพิ่มผ่าน `/admin` ข้อมูลเก็บใน MongoDB
- **โปรเจกต์เด่น** ที่มีหน้าของตัวเอง เพิ่มใน `src/content/showcase.ts` และวางภาพใน `public/projects/<slug>/`

## รูปเจ้าของเว็บ

- `public/me/portrait.webp` รูปหน้าแรก พื้นโปร่งใส 851x1113
- `public/me/faces.webp` รูปหน้าติดต่อ
