import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import MainLayout from "@/components/layout/MainLayout";
import Providers from "../providers";
import PortfolioViewTracker from "@/components/analytics/PortfolioViewTracker";
import VideoServiceDeskScript from "@/components/analytics/VideoServiceDeskScript";

const sans = localFont({ src: "../fonts/ibm-plex-sans.woff2", weight: "100 700", variable: "--font-sans" });
const mono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-400.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-mono-500.woff2", weight: "500" },
    { path: "../fonts/ibm-plex-mono-600.woff2", weight: "600" },
  ],
  variable: "--font-mono",
});
const display = localFont({ src: "../fonts/space-grotesk.woff2", weight: "300 700", variable: "--font-display" });

export const metadata: Metadata = {
  title: "Pankaj Suthar",
  description:
    "Pankaj Suthar — full-stack developer specializing in system design, backend engineering, and building web & mobile apps.",
  openGraph: {
    title: "Pankaj Suthar",
    description:
      "Full-stack developer specializing in system design, backend engineering, and building web & mobile apps.",
    url: "https://pankajsuthar.dev",
    siteName: "Pankaj Suthar",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Pankaj Suthar",
    description:
      "Full-stack developer specializing in system design, backend engineering, and building web & mobile apps.",
    creator: "@Inyourdream0007",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} ${display.variable}`}>
        <Providers>
          <VideoServiceDeskScript />
          <PortfolioViewTracker />
          <MainLayout>{children}</MainLayout>
        </Providers>
      </body>
    </html>
  );
}
