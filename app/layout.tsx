import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dithar-and-nay-nay-ficv.vercel.app"),
  title: "Dithar Kyaw & Dr. Nay Yi Yi Htoo — Wedding Reception Invitation",
  description:
    "Together with their parents, Dithar Kyaw and Dr. Nay Yi Yi Htoo cordially invite you to celebrate their Wedding Reception at Lotte Hotel Yangon on Sunday, January 03, 2027.",
  openGraph: {
    title: "Dithar Kyaw & Dr. Nay Yi Yi Htoo — Wedding Reception Invitation",
    description:
      "Together with their parents, Dithar Kyaw and Dr. Nay Yi Yi Htoo cordially invite you to celebrate their Wedding Reception at Lotte Hotel Yangon on Sunday, January 03, 2027.",
    url: "https://dithar-and-nay-nay-ficv.vercel.app",
    siteName: "Dithar & NAY YI Wedding",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dithar Kyaw & Dr. Nay Yi Yi Htoo — Wedding Reception Invitation",
    description:
      "Wedding Reception at Lotte Hotel Yangon · Sunday, January 03, 2027.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}