import type { Metadata } from "next";
import "@fontsource/anton/400.css";
import "./globals.css";
import LiveCursor from "../components/LiveCursor";

export const metadata: Metadata = {
  title: "A Square Design — Independent Design Magazine",
  description: "A Square Design is an independent studio for visual culture.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><LiveCursor />{children}</body>
    </html>
  );
}
