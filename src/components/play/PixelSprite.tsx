/** ตัวละครพิกเซลจาก LinkDonate — ไฟล์ละหนึ่งแถบ 29 เฟรม เฟรมละ 44x38 */
export const PIXEL_KINDS = ["cat", "dog", "bunny", "bear", "penguin", "frog", "chick", "wizard", "ninja", "robot"] as const;
export type PixelKind = (typeof PIXEL_KINDS)[number];

const FRAMES = 29;
const POSES = {
  walk: { start: 0, count: 4, seconds: 0.64 },
  idle: { start: 8, count: 2, seconds: 0.9 },
  flip: { start: 16, count: 6, seconds: 0.66 },
  cheer: { start: 22, count: 3, seconds: 0.6 },
  dance: { start: 25, count: 4, seconds: 0.8 },
};
export type Pose = keyof typeof POSES;

export default function PixelSprite({ kind, pose, scale, className = "" }: { kind: PixelKind; pose: Pose; scale: number; className?: string }) {
  const { start, count, seconds } = POSES[pose];
  const width = 44 * scale;
  return (
    <span
      aria-hidden="true"
      className={`sprite block shrink-0 ${className}`}
      style={{
        width,
        height: 38 * scale,
        backgroundImage: `url(/pixel/${kind}.png)`,
        backgroundSize: `${FRAMES * width}px 100%`,
        ["--from" as string]: `${-start * width}px`,
        ["--to" as string]: `${-(start + count) * width}px`,
        animationDuration: `${seconds}s`,
        animationTimingFunction: `steps(${count})`,
      }}
    />
  );
}
