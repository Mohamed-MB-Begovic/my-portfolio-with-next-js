import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: '/mb-icon.svg' },
  title: "Mohamed Mohamud - Software Developer",
  description: "Personal portfolio of a software developer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
