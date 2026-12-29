import { getStroke } from "perfect-freehand";

export interface Stroke {
  color: string;
  size: number;
  highlighter?: boolean;
  points: number[][];
}

/** แปลงเส้นหนึ่งเส้นเป็น Path2D ใช้ค่าปากกาหมึกซึมชุดเดียวกับ Happy Write */
export function strokePath({ points, size, highlighter }: Stroke): Path2D {
  const outline = getStroke(points, {
    size: size * 1.25,
    thinning: highlighter ? 0 : 0.55,
    smoothing: 0.62,
    streamline: 0.4,
    simulatePressure: true,
    easing: (t) => Math.sin((t * Math.PI) / 2),
    end: { cap: true, taper: highlighter ? 0 : size * 1.5 },
  });
  const path = new Path2D();
  if (outline.length < 4) {
    path.arc(points[0][0], points[0][1], size / 2, 0, Math.PI * 2);
    return path;
  }
  // ลากโค้งผ่านจุดกึ่งกลาง ให้ขอบหมึกลื่น
  path.moveTo(outline[0][0], outline[0][1]);
  outline.forEach(([ax, ay], i) => {
    const [bx, by] = outline[(i + 1) % outline.length];
    path.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
  });
  path.closePath();
  return path;
}
