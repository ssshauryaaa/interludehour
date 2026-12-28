import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, Geist } from "next/font/google";
import { SITE_META } from "@/lib/content";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "800"],
  variable: "--font-bricolage",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  icons: {
    icon: "/images/tab-icon.jpg",
    apple: "/images/tab-icon.jpg",
  },
  other: {
    "claude:search": SITE_META.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(bricolage.variable, figtree.variable, "font-sans", geist.variable)}
    >
      <body>{children}</body>
    </html>
  );
}
