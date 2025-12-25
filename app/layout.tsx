import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raevia | Refined Beauty & Elevated Grooming",
  description: "Luxury unisex salon for him, her & all. Experience aesthetic minimalism and calm luxury.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={clsx(
          playfair.variable,
          inter.variable,
          "antialiased min-h-screen bg-background text-foreground selection:bg-gold selection:text-charcoal"
        )}
      >
        {children}
      </body>
    </html>
  );
}
