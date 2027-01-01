"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import CommandPalette from "./CommandPalette";

const NAVBAR = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#education", label: "Education" },
  ];

  return (
    <header className="w-full text-xs sm:text-[13.5px] font-sans mx-auto flex items-center mt-7 sm:mt-9 pb-3 justify-between max-w-2xl border-b border-dashed border-neutral-300 dark:border-neutral-800">
      {/* Left: Command Palette trigger */}
      <div className="shrink-0">
        <CommandPalette />
      </div>

      {/* Right: Navigation Links & Controls */}
      <nav aria-label="Main Navigation" className="flex items-center gap-3 sm:gap-4">
        {navItems.map(({ href, label }) => {
          const isActive = href === "/" ? pathname === "/" : false;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className="group inline-flex flex-col items-center"
            >
              <span
                className="text-neutral-500 dark:text-neutral-400 relative transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                {label}
              </span>
            </Link>
          );
        })}

        <div className="flex items-center pl-2 border-l border-dashed border-neutral-300 dark:border-neutral-800">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default NAVBAR;
