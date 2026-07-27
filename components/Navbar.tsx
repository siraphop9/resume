"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { X, Menu } from "lucide-react";

const accentStyle = {
  backgroundImage: "linear-gradient(135deg, #4F8EF7 0%, #7C5FF5 60%, #38BDF8 100%)",
  backgroundSize: "200% auto",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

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
      <nav className="fixed top-0 z-50 w-full">
        {/* Frosted bar */}
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(15,17,23,0.75)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(20px)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-5 flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-black tracking-tight">
            <span style={accentStyle}>Siraphop</span>
          </Link>

          {/* Desktop: pill nav */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex">
            <div
              className="flex items-center gap-1 rounded-full p-1"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {links.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className="relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200"
                    style={active
                      ? { color: "rgba(230,235,255,0.95)" }
                      : { color: "rgba(180,195,240,0.45)" }
                    }
                  >
                    {active && (
                      <span
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: "linear-gradient(135deg, rgba(79,142,247,0.15), rgba(124,95,245,0.1))",
                          border: "1px solid rgba(79,142,247,0.2)",
                        }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Mobile: hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full transition-all"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(200,215,255,0.7)",
            }}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute top-16 left-0 right-0 mx-4 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(18,21,32,0.97)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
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
                  color: pathname === href ? "rgba(230,235,255,0.95)" : "rgba(180,195,240,0.5)",
                  background: pathname === href ? "rgba(79,142,247,0.07)" : "transparent",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span className="text-base font-medium">{label}</span>
                {pathname === href && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#4F8EF7" }}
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