/** โปรเจกต์ที่เก็บใน MongoDB และจัดการผ่าน /admin */
export interface Project {
  _id: string;
  id: number;
  index: string;
  title: string;
  description: string;
  coverImage: string;
  gallery: string[];
  techStack: string[];
}

export type ProjectInput = Pick<Project, "title" | "description" | "coverImage" | "gallery" | "techStack">;
