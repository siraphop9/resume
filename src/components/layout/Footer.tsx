import { SOCIALS } from "@/config/site";
import Wave from "@/components/layout/Wave";
import MotionToggle from "@/components/play/MotionToggle";
import SocialIcon from "@/components/SocialIcon";

export default function Footer() {
  return (
    <footer className="no-print">
      <Wave className="text-sky" />
      <div className="bg-sky">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
        <p>
          <span className="font-display text-xl">Siraphop</span>
          <span className="ml-3 text-soft">ขอบคุณที่เข้ามารับชมครับ</span>
        </p>
        <MotionToggle className="hover:bg-white/60" />
        <ul className="-mx-3 flex">
          {SOCIALS.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex size-11 items-center justify-center rounded-full hover:bg-white/60">
                <SocialIcon name={name} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </footer>
  );
}
