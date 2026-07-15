import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PC Technologies | Coming Soon",
  description:
    "PC Technologies provides premium computers, custom PC builds, enterprise IT, networking, CCTV and technical support in Sri Lanka.",
  metadataBase: new URL("https://pctechnologies.lk"),
  openGraph: {
    title: "PC Technologies | Coming Soon",
    description:
      "A new digital experience for premium computers and professional IT solutions is coming soon.",
    url: "https://pctechnologies.lk",
    siteName: "PC Technologies",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
