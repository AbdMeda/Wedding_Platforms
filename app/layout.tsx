import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Playfair_Display,
  JetBrains_Mono,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/lib/lenis";
import { ToastProvider } from "@/components/ui/Toaster";
import { CustomCursor } from "@/components/ui/CustomCursor";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const accent = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic", "normal"],
  variable: "--font-accent",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maison Éternel — Luxury Weddings & Celebrations",
    template: "%s · Maison Éternel",
  },
  description:
    "Where premier venues, curated vendors, and seamless planning converge into one unforgettable luxury experience across the Middle East.",
  keywords: ["luxury weddings", "wedding venues", "Dubai weddings", "event planning", "Middle East"],
};

export const viewport: Viewport = {
  themeColor: "#FAF8F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${accent.variable} ${mono.variable} ${script.variable}`}
    >
      <body>
        <ToastProvider>
          <LenisProvider>
            {children}
            <CustomCursor />
          </LenisProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
