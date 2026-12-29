const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/;

/** URL สำหรับแสดงภาพโปรเจกต์ — ภาพบน Cloudinary จะถูกย่อและเลือกฟอร์แมตให้เหมาะกับเบราว์เซอร์ */
export function projectImage(src: string, width: number): string {
  if (CLOUDINARY_UPLOAD.test(src)) {
    return src.replace(CLOUDINARY_UPLOAD, `$1c_limit,w_${width},f_auto,q_auto/$2`);
  }
  return src.replace(/\.webp$/i, ".png");
}
