import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wakawaka.coffee"),
  title: "WakaWaka Coffee",
  description:
    "Fresh roasted specialty coffee, thoughtful brewing, and warm everyday rituals.",
  openGraph: {
    title: "WakaWaka Coffee",
    description:
      "Fresh roasted specialty coffee, thoughtful brewing, and warm everyday rituals.",
    url: "https://wakawaka.coffee",
    siteName: "WakaWaka Coffee",
    images: [
      {
        url: "/images/wakawaka-coffee-hero.png",
        width: 1774,
        height: 887,
        alt: "WakaWaka Coffee hero image",
      },
    ],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
