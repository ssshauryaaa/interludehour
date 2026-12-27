import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SITE_META } from "@/lib/content";
import "./globals.css";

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
      className={`${bricolage.variable} ${figtree.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
