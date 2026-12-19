import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "World Cricket Hub",
  description: "Your global destination for cricket scores, fixtures and news."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}