import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Smart Study Scanner — Lecture photos, searchable by text",
  description:
    "Capture classroom boards or batch-import lecture photos, file notes by subject while OCR runs in the background, and search by title, recognized text, or date.",
  icons: {
    icon: [{ url: "/app-logo.png", type: "image/png" }],
    shortcut: "/app-logo.png",
    apple: "/app-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-[var(--surface-page)] font-sans text-[var(--ink-primary)] selection:bg-[#1d4ed8]/15 selection:text-[#14181f]"
      >
        {children}
      </body>
    </html>
  );
}
