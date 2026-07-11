"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navItems = [
  { name: "HOME", href: "/" },
  { name: "PROJECTS", href: "/projects" },
  { name: "STACK", href: "/stack" },
  { name: "TIMELINE", href: "/timeline" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    // Sync initial state from document.documentElement class
    const isDark = document.documentElement.classList.contains("dark");
    const initialTheme = isDark ? "dark" : "light";
    const frame = requestAnimationFrame(() => {
      setTheme(initialTheme);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setTheme(newTheme);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-void-black/80 backdrop-blur-md border-b border-circuit-grey">
      <nav className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
        <Link 
          href="/" 
          className="font-headline-md text-headline-md font-bold text-logic-teal tracking-tighter hover:opacity-90 transition-opacity"
        >
          M_ALI.CORE
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-code-snippet text-code-snippet">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`${
                  isActive
                    ? "text-logic-teal border-b border-logic-teal pb-1"
                    : "text-on-surface-variant hover:text-logic-teal transition-colors"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Theme Toggle & SSH Connect */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center p-2 border border-logic-teal/30 hover:border-logic-teal text-logic-teal transition-all active:scale-95"
            title="Toggle theme"
            aria-label="Toggle Theme"
          >
            <span className="material-symbols-outlined text-base">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <a
            href="mailto:muhammadal@proton.me"
            className="flex items-center gap-2 px-5 py-2 border border-logic-teal/30 hover:border-logic-teal text-logic-teal font-label-caps transition-all text-xs active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">terminal</span>
            SSH_INIT
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center p-2 border border-logic-teal/30 text-logic-teal transition-all active:scale-95"
            title="Toggle theme"
            aria-label="Toggle Theme"
          >
            <span className="material-symbols-outlined text-base">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-logic-teal hover:text-primary-fixed-dim transition-colors flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-void-black border-b border-circuit-grey px-gutter py-4 flex flex-col gap-4 font-code-snippet text-code-snippet">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 ${
                  isActive ? "text-logic-teal font-bold" : "text-on-surface-variant"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <a
            href="mailto:muhammadal@proton.me"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 py-3 border border-logic-teal/30 text-logic-teal font-label-caps text-xs"
          >
            <span className="material-symbols-outlined text-sm">terminal</span>
            SSH_INIT
          </a>
        </div>
      )}
    </header>
  );
}
