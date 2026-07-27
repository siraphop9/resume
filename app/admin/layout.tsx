export default function AdminLayout({ children }: { children: React.ReactNode }) {
    // Admin pages use their own layout — no Navbar/Footer from root layout
    return <>{children}</>;
}
