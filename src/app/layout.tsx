import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MILEBAH — Social Media Marketing & Management",
    template: "%s | MILEBAH"
  },
  description:
    "Social media strategy, content creation, community management, paid advertising, analytics and reporting — brought together by one creative team.",
  applicationName: "MILEBAH",
  openGraph: {
    title: "MILEBAH — Social Media Marketing & Management",
    description:
      "A clearer strategy. Better content. Social media managed with purpose.",
    type: "website",
    siteName: "MILEBAH"
  },
  twitter: {
    card: "summary_large_image",
    title: "MILEBAH — Social Media Marketing & Management",
    description:
      "A clearer strategy. Better content. Social media managed with purpose."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07070c"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
