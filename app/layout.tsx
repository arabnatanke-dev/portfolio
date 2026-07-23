import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { SiteProvider } from "./components/SiteProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Builds absolute social metadata from the current request host for every deployment. */
export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Abdulla Chukhray — Full-Stack Developer",
      template: "%s — Abdulla Chukhray",
    },
    description:
      "Full-stack developer creating modern, fast and scalable web products with React, Next.js and Node.js.",
    keywords: [
      "Full-Stack Developer",
      "React Developer",
      "Next.js Developer",
      "Web Development",
      "Frontend Developer",
    ],
    authors: [{ name: "Abdulla Chukhray" }],
    creator: "Abdulla Chukhray",
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: "Abdulla Chukhray — Full-Stack Developer",
      description:
        "Thoughtful digital products, built from interface to infrastructure.",
      type: "website",
      locale: "en_US",
      alternateLocale: "ru_RU",
      images: [{ url: `${origin}/og.png`, width: 1744, height: 915, alt: "Abdulla Chukhray — Full-Stack Developer" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Abdulla Chukhray — Full-Stack Developer",
      description:
        "Thoughtful digital products, built from interface to infrastructure.",
      images: [`${origin}/og.png`],
    },
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
  };
}

/** Provides the shared document shell, fonts and interactive site chrome. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
