import { hillAt } from "@/lib/hill";

const STEPS = 60;
const CURVE = Array.from({ length: STEPS + 1 }, (_, i) => `${(i / STEPS) * 100} ${(1 + hillAt(i / STEPS)).toFixed(3)}`).join("L");

/** เนินสีขาวท้ายส่วน ตัวละคร (Walker scale 2) ที่เป็นลูกจะเดินขึ้นลงตามเนิน */
export default function HillWalk({ children }: { children: React.ReactNode }) {
  return (
    <div className="pointer-events-none relative h-36 overflow-x-clip text-white [--hill:14px]">
      {/* เว้นขอบข้างละ 44px เท่าครึ่งตัวละคร เส้นเนินจึงตรงกับกลางตัวพอดี */}
      <svg aria-hidden="true" viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute bottom-6 left-11 h-7 w-[calc(100%-88px)]">
        <path fill="currentColor" d={`M${CURVE}L100 2L0 2z`} />
      </svg>
      <div className="absolute right-0 bottom-6 h-7 w-[45px] bg-current" />
      <div className="absolute inset-x-0 -bottom-px h-[26px] bg-current" />
      <div className="absolute inset-x-0 bottom-[37px] h-20 text-ink">{children}</div>
    </div>
  );
}
