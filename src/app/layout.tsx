import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { PwaRegister } from "@/components/PwaRegister";
import { PreferencesProvider } from "@/lib/preferences";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://cybercafetools.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cyber Cafe Tools — Smart Print & Indian Cyber Cafe Utilities",
    template: "%s | Cyber Cafe Tools",
  },
  description:
    "Create passport photos, PVC ID cards, compress images to exact KB limits, merge PDFs, generate counter UPI QR tent cards, and access 140+ Indian & Bihar Government portals.",
  keywords: [
    "cyber cafe tools",
    "passport photo maker",
    "pvc id card print",
    "indian government websites directory",
    "bihar government websites",
    "bihar rtps serviceplus",
    "bihar bhumi jamabandi",
    "csc digital seva tools",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Cyber Cafe Tools",
    title: "Cyber Cafe Tools — Smart Print & Indian Cyber Cafe Utilities",
    description:
      "Counter-ready print tools, PDF utilities, and 140+ official Indian & Bihar Government portals for Cyber Cafes & CSC Centers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber Cafe Tools — Smart Print & Indian Cyber Cafe Utilities",
    description:
      "Counter-ready print tools, PDF utilities, and 140+ official Indian & Bihar Government portals for Cyber Cafes & CSC Centers.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0F172A] antialiased pb-16 md:pb-0 overflow-x-hidden">
        <PreferencesProvider>
          {children}
          <MobileBottomBar />
          <PwaRegister />
        </PreferencesProvider>
        <Analytics />
      </body>
    </html>
  );
}
