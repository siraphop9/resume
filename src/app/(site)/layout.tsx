import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PageMotion from "@/components/layout/PageMotion";

/** โครงของหน้าสาธารณะ — หน้า /admin อยู่นอกกลุ่มนี้จึงไม่มีเมนูและส่วนท้าย */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <PageMotion>{children}</PageMotion>
      <Footer />
    </div>
  );
}
