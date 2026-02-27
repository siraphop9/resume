"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { X, Menu } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 z-50 w-full bg-transparent">
        <div className="max-w-5xl mx-auto px-4 flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-black tracking-tight">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #0588F0, #0090FF, #5EB1EF, #8EC8F6, #0588F0)",
                backgroundSize: "200% auto",
              }}
            >
              Siraphop
            </span>
          </Link>

          {/* Desktop: center pill nav */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex">
            <div
              className="flex items-center gap-1 rounded-full p-1.5 backdrop-blur-xl"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 4px 6px -1px rgba(0,0,0,0.3)",
              }}
            >
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300"
                  style={pathname === href ? { color: "rgba(255,255,255,0.95)" } : { color: "rgba(255,255,255,0.5)" }}
                >
                  {pathname === href && (
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.1), 0 1px 2px 0 rgba(0,0,0,0.3)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile: hamburger button */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full transition-all"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.7)",
            }}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute top-16 left-0 right-0 mx-4 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(14,14,14,0.96)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-6 py-4 transition-all duration-200"
                style={{
                  color: pathname === href ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.5)",
                  background: pathname === href ? "rgba(0,144,255,0.08)" : "transparent",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span className="text-base font-medium">{label}</span>
                {pathname === href && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#0090FF" }}
                  />
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}