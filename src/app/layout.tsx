import type { Metadata } from "next";
import { Phudu, Urbanist } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const phudu = Phudu({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-phudu",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sunrise Engineers | Electrical & Energy Infrastructure",
    template: "%s | Sunrise Engineers",
  },
  description:
    "Government-licensed electrical contractor in Pune, Maharashtra. Industrial electrical, transformer services, solar power systems, MSEDCL liaisoning, maintenance and system audits.",
  keywords: [
    "Sunrise Engineers",
    "electrical contractor Pune",
    "industrial electrical services",
    "transformer services Maharashtra",
    "commercial solar power systems",
    "MSEDCL liaisoning",
    "electrical safety audit",
  ],
  openGraph: {
    title: "Sunrise Engineers | Electrical & Energy Infrastructure",
    description:
      "Government-licensed electrical contractor with over a decade of experience powering Maharashtra's leading industries.",
    type: "website",
    locale: "en_IN",
    siteName: "Sunrise Engineers",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${phudu.variable} ${urbanist.variable}`}>
      <body className="bg-canvas text-ink font-body antialiased selection:bg-dark-surface selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
