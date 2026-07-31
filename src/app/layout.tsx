import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { name, siteUrl } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: name,
  authors: [{ name, url: siteUrl }],
  creator: name,
  robots: { index: true, follow: true },
  openGraph: {
    siteName: name,
    locale: "en_US",
    images: [
      {
        url: "/hero.webp",
        width: 256,
        height: 256,
        alt: `Portrait of ${name}`,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/hero.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-neutral-950 font-sans text-neutral-50">
        {children}
      </body>
    </html>
  );
}
