"use client";
import type { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider, ThemeProviderProps } from "next-themes";

type Props = ThemeProviderProps & {
  children: ReactNode;
};
export function ThemeProvider({ children, ...props }: Props) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}