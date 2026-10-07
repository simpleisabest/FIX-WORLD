import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixworld.app"),
  title: "FIX WORLD™",
  description: "Evidence-based troubleshooting for devices, software, and systems.",
  robots: { index: false, follow: false },
};

export default function RedirectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="icon" href="data:," /></head><body>{children}</body></html>;
}
