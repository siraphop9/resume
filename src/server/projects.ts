import { ObjectId } from "mongodb";
import { getDb } from "@/server/db";
import type { Project, ProjectInput } from "@/types/project";

const collection = async () => (await getDb()).collection("project");

export async function listProjects(): Promise<Project[]> {
  const docs = await (await collection()).find({}).sort({ id: 1 }).toArray();
  return JSON.parse(JSON.stringify(docs));
}

/** สำหรับหน้าเว็บ: คืน null เมื่อฐานข้อมูลไม่ตอบใน 8 วินาที เพื่อให้ส่วนอื่นของหน้ายังแสดงได้ */
export async function listProjectsOrNull(): Promise<Project[] | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      listProjects(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Database timeout")), 8000);
      }),
    ]);
  } catch (err) {
    console.error("Failed to load projects:", err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function createProject(input: Partial<ProjectInput> & Pick<ProjectInput, "title" | "description" | "coverImage">): Promise<number> {
  const col = await collection();
  const last = await col.findOne({}, { sort: { id: -1 } });
  const id = (last?.id ?? 0) + 1;
  const coverImage = input.coverImage.trim();
  await col.insertOne({
    id,
    index: String(id).padStart(2, "0"),
    title: input.title.trim(),
    description: input.description.trim(),
    coverImage,
    gallery: Array.isArray(input.gallery) ? input.gallery.filter(Boolean) : [coverImage],
    techStack: Array.isArray(input.techStack) ? input.techStack.filter(Boolean) : [],
  });
  return id;
}

/** คืน false เมื่อไม่พบโปรเจกต์ */
export async function updateProject(id: string, input: Partial<ProjectInput>): Promise<boolean> {
  const { title, description, coverImage, gallery, techStack } = input;
  const result = await (await collection()).updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        ...(title && { title: title.trim() }),
        ...(description && { description: description.trim() }),
        ...(coverImage && { coverImage: coverImage.trim() }),
        ...(gallery && { gallery: gallery.filter(Boolean) }),
        ...(techStack && { techStack: techStack.filter(Boolean) }),
      },
    },
  );
  return result.matchedCount > 0;
}

/** คืน false เมื่อไม่พบโปรเจกต์ */
export async function deleteProject(id: string): Promise<boolean> {
  const result = await (await collection()).deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount > 0;
}
