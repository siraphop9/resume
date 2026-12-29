export const SOCIALS = [
  { name: "Facebook", handle: "sir.phph.nxy.sa", href: "https://www.facebook.com/sir.phph.nxy.sa/" },
  { name: "Instagram", handle: "@kong.siraphop", href: "https://www.instagram.com/kong.siraphop/" },
  { name: "LINE", handle: "T--Un6rRr4", href: "https://line.me/ti/p/T--Un6rRr4" },
  { name: "GitHub", handle: "siraphop9", href: "https://github.com/siraphop9" },
] as const;

export type SocialName = (typeof SOCIALS)[number]["name"];

export const SKILL_GROUPS = [
  { title: "ภาษา", items: ["JavaScript", "Python", "PHP", "HTML", "CSS"] },
  { title: "หน้าบ้าน", items: ["React", "Next.js", "Tailwind CSS", "Bootstrap 5"] },
  { title: "หลังบ้าน", items: ["Node.js", "Express", "Laravel"] },
  { title: "ฐานข้อมูล", items: ["MySQL", "PostgreSQL", "MongoDB", "NoSQL"] },
  { title: "ข้อมูลและ ML", items: ["Machine Learning", "Power BI"] },
  { title: "เครื่องมือ", items: ["GitHub", "Docker", "Postman", "Figma", "UX/UI"] },
];
