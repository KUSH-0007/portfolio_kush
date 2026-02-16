import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Kush | Portfolio",
  description: "Portfolio of Kush - Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "min-h-screen bg-black font-sans antialiased",
          inter.variable,
          playfair.variable
        )}
      >
        <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4 sm:p-24">
          <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
            {/* Background Grid Pattern if needed, but simple radial is in css */}
          </div>
          {children}
        </main>
      </body>
    </html>
  );
}
