"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconBrandTabler, IconMoon, IconMoonFilled } from "@tabler/icons-react";
import { useSidebar } from "../ui/sidebar";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const { open, animate } = useSidebar();
  // Fix hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="flex items-center justify-start gap-2  group/sidebar py-2 cursor-pointer"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "light" ? <IconMoonFilled className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" /> : <IconMoon className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />}
      <motion.span
        animate={{
          display: animate ? (open ? "inline-block" : "none") : "inline-block",
          opacity: animate ? (open ? 1 : 0) : 1,
        }}
        className="text-neutral-700 dark:text-neutral-200 text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block p-0! m-0!"
      >
        {theme === "light" ? "Light" : "Dark"} Mode
      </motion.span>
    </div>
  );
}
