/**
 * โปรเจกต์เด่นที่มีหน้าของตัวเอง (/projects/[slug])
 * ข้อมูลอยู่ในโค้ด จึงแสดงได้แม้ฐานข้อมูลล่ม ส่วนโปรเจกต์อื่นเพิ่มผ่าน /admin
 */
export interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export interface ShowcaseProject {
  slug: string;
  title: string;
  kind: string;
  headline: string;
  summary: string;
  link: { href: string; label: string };
  facts: { value: string; label: string }[];
  features: { title: string; text: string }[];
  techStack: string[];
  /** landscape = หน้าจอเว็บ 16:10, portrait = ภาพ iPad 3:4 */
  shape: "landscape" | "portrait";
  shots: Shot[];
}

export const SHOWCASE: ShowcaseProject[] = [
  {
    slug: "linkdonate",
    title: "LinkDonate",
    kind: "เว็บแพลตฟอร์ม",
    headline: "ระบบรับโดเนทสำหรับสตรีมเมอร์ไทย",
    summary:
      "ผู้ชมโอนเข้าพร้อมเพย์ของสตรีมเมอร์โดยตรง ระบบตรวจสลิปให้อัตโนมัติ แล้วเด้งแจ้งเตือนขึ้นจอ OBS แบบเรียลไทม์ โดยไม่หักค่าธรรมเนียมจากยอดโดเนท",
    link: { href: "https://linkdonate.com", label: "เปิด linkdonate.com" },
    facts: [
      { value: "0%", label: "ค่าธรรมเนียม" },
      { value: "548", label: "สตรีมเมอร์ที่ใช้งาน (ธ.ค. 2026)" },
      { value: "36", label: "ธีมแจ้งเตือนและ widget" },
    ],
    features: [
      { title: "ตรวจสลิปอัตโนมัติ", text: "รับทั้งพร้อมเพย์ QR โอนผ่านธนาคาร และซองอั่งเปา TrueMoney เงินเข้าบัญชีสตรีมเมอร์ทันที" },
      { title: "แจ้งเตือนบน OBS", text: "วางลิงก์เดียวใน Browser Source ใช้ได้กับ Twitch, YouTube, Facebook Gaming และ TikTok Live" },
      { title: "Widget บนจอไลฟ์", text: "หลอดเป้าหมาย อันดับผู้โดเนท ตัวจับเวลา และตัวละครพิกเซลที่เดินบนจอเมื่อมีคนโดเนท" },
      { title: "รวมแชทสามแพลตฟอร์ม", text: "อ่านแชทสดจาก TikTok, YouTube และ Twitch ในจอเดียว" },
      { title: "สรุปภาษี", text: "รวมรายได้ตามปีภาษี ประเมินภาษีเบื้องต้น และออกเอกสาร PDF" },
    ],
    techStack: ["Next.js", "TypeScript", "Express", "MongoDB", "Redis", "Socket.IO", "Stripe", "Tailwind CSS"],
    shape: "landscape",
    shots: [
      { src: "/projects/linkdonate/dashboard.webp", alt: "หน้าแดชบอร์ดของ LinkDonate แสดงยอดโดเนทและกราฟแนวโน้ม", caption: "แดชบอร์ดสรุปยอดโดเนท" },
      { src: "/projects/linkdonate/alert.webp", alt: "หน้าตั้งค่าแจ้งเตือนโดเนทพร้อมธีมให้เลือก", caption: "เลือกธีมแจ้งเตือนพร้อมดูตัวอย่างสด" },
      { src: "/projects/linkdonate/walker.webp", alt: "หน้าตั้งค่าตัวละครพิกเซลที่เดินบนจอไลฟ์", caption: "ตัวละครเดินบนจอไลฟ์" },
      { src: "/projects/linkdonate/tax.webp", alt: "หน้าคำนวณภาษีเงินได้จากยอดโดเนท", caption: "คำนวณภาษีจากยอดโดเนท" },
      { src: "/projects/linkdonate/timer.webp", alt: "หน้าตั้งค่าตัวจับเวลาบนจอไลฟ์", caption: "ตัวจับเวลาบนจอไลฟ์" },
    ],
  },
  {
    slug: "happy-write",
    title: "Happy Write",
    kind: "แอป iPad",
    headline: "สมุดโน้ตลายมือสำหรับ iPad และ Apple Pencil",
    summary:
      "เขียนได้ลื่นเหมือนหมึกจริง จดทับ PDF ทำแฟลชการ์ด และวางแผนรายสัปดาห์ในแอปเดียว โน้ตเก็บในเครื่องและซิงค์ผ่าน iCloud ของผู้ใช้เอง ไม่ต้องสมัครบัญชี",
    link: {
      href: "https://apps.apple.com/th/app/happy-write-notes-planner/id6821306035",
      label: "ดูบน App Store",
    },
    facts: [
      { value: "14", label: "ภาษาที่รองรับ" },
      { value: "10", label: "แบบกระดาษ" },
      { value: "0", label: "บัญชีที่ต้องสมัคร" },
    ],
    features: [
      { title: "หมึกที่ตอบสนองแรงกด", text: "ปากกา ดินสอ และไฮไลต์รับแรงกดของ Apple Pencil มีระบบกันฝ่ามือ วาดค้างแล้วกลายเป็นรูปทรงเป๊ะ" },
      { title: "จดทับ PDF", text: "นำเข้าสไลด์หรือใบงาน เขียนทับ แล้วส่งออกโดยหน้าต้นฉบับยังคมชัด" },
      { title: "แฟลชการ์ด", text: "ทำการ์ดด้วยลายมือ แล้วให้ระบบเว้นช่วงทบทวนเลือกใบที่ควรอ่านต่อ" },
      { title: "ค้นหาลายมือ", text: "ค้นได้ทั้งข้อความที่พิมพ์และลายมือ โดยประมวลผลในเครื่อง" },
      { title: "โค้ดชุดเดียว", text: "ใช้ TypeScript ชุดเดียวกันทั้ง iOS, Android และเว็บ ผ่าน Capacitor" },
    ],
    techStack: ["React", "TypeScript", "Capacitor", "Canvas", "SQLite", "CloudKit", "PDF.js", "Zustand"],
    shape: "portrait",
    shots: [
      { src: "/projects/happy-write/notes.webp", alt: "หน้าจดโน้ตวิชาแคลคูลัสใน Happy Write", caption: "จดโน้ตด้วยลายมือ" },
      { src: "/projects/happy-write/planner.webp", alt: "แพลนเนอร์รายสัปดาห์ตกแต่งด้วยสติกเกอร์", caption: "แพลนเนอร์รายสัปดาห์" },
      { src: "/projects/happy-write/pdf.webp", alt: "การเขียนทับเอกสาร PDF", caption: "เขียนทับ PDF" },
      { src: "/projects/happy-write/flashcards.webp", alt: "โหมดทบทวนแฟลชการ์ด", caption: "ทบทวนด้วยแฟลชการ์ด" },
      { src: "/projects/happy-write/stickers.webp", alt: "แผงเลือกสติกเกอร์และกระดาษโน้ต", caption: "สติกเกอร์และกระดาษโน้ต" },
      { src: "/projects/happy-write/icloud.webp", alt: "Happy Write ในโหมดมืด", caption: "โหมดมืดและซิงค์ iCloud" },
    ],
  },
];
