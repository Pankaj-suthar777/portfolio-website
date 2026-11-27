"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";

export default function ThemeSwitch() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-switch"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <span className="theme-light"><FiMoon size={18} aria-hidden="true" /><span className="sr-only">Switch to dark mode</span></span>
      <span className="theme-dark"><FiSun size={18} aria-hidden="true" /><span className="sr-only">Switch to light mode</span></span>
    </button>
  );
}
