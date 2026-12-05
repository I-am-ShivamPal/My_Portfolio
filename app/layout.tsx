import "./globals.css";
import type { Metadata } from "next";
import { PowerProvider } from "@/src/components/dashboard/PowerContext";

export const metadata: Metadata = {
  title: "Shivam Pal | AI/ML Developer",
  description: "AI/ML Developer building intelligent systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <PowerProvider>{children}</PowerProvider>
      </body>
    </html>
  );
}
