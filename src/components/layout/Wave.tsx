/** ขอบโค้งท้ายส่วนที่ไหวช้า ๆ กำหนดสีของส่วนถัดไปด้วย text-* */
export default function Wave({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`-mb-px overflow-hidden ${className}`}>
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="wave alive block h-[clamp(28px,5vw,72px)] w-[116%]">
        <path fill="currentColor" d="M0 44C210 2 390 78 630 44S1020 8 1200 42V80H0z" />
      </svg>
    </div>
  );
}
