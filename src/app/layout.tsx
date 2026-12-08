import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { Masthead } from "@/components/layout/Masthead";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Darshak Itihas Nidhi | A Foundation for Studies in History",
  description:
    "Darshak Itihas Nidhi is a Gujarat-based, not-for-profit foundation for studies in history, with particular focus on Gujarat's maritime and port history.",
  keywords: [
    "Darshak Itihas Nidhi",
    "DIN",
    "Historical Research",
    "Indian History",
    "Maritime Research",
    "Gujarat History",
    "Maritime Heritage",
    "Port Towns",
    "Archival Studies",
    "Historical Manuscripts",
    "E-Books",
    "Academic Conferences",
  ],
  authors: [{ name: "Darshak Itihas Nidhi" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="theme-archival">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-canvas text-text-primary selection:bg-accent/20 selection:text-accent">
        <ThemeProvider>
          {/* Top Archival Masthead with Title, Crest & Tagline */}
          <Masthead />

          {/* Sticky Morphing Navigation Bar */}
          <Navbar />

          {/* Main Page Content */}
          <main className="flex-1 w-full flex flex-col">{children}</main>

          {/* Institutional Archival Footer with Theme Switcher */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
