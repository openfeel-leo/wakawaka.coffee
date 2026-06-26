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
  metadataBase: new URL("https://www.wakawaka.coffee"),
  title: "WakaWaka Coffee",
  description:
    "A caffeinated coffee meme community preparing for a Solana token launch.",
  openGraph: {
    title: "WakaWaka Coffee",
    description:
      "A caffeinated coffee meme community preparing for a Solana token launch.",
    url: "https://www.wakawaka.coffee",
    siteName: "WakaWaka Coffee",
    images: [
      {
        url: "/images/wakawaka.png",
        width: 3000,
        height: 1397,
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
