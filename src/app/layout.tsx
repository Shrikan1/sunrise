import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sunrise Engineers | Electrical & Energy Infrastructure",
  description:
    "Government-licensed electrical contractor in Pune, Maharashtra. Industrial electrical, transformer, solar, MSEDCL liaisoning, maintenance and testing services.",
  keywords: ["Sunrise Engineers", "electrical contractor Pune", "industrial electrical services", "solar power systems", "transformer services"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
