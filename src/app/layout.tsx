import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// ─── Font ─────────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

// ─── Metadata ─────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Bravehearts of Ethiopia Cancer Foundation",
    template: "%s | Bravehearts of Ethiopia",
  },
  description:
    "A nonprofit foundation providing compassionate cancer care, awareness, early detection, and psychosocial support to patients and families across Ethiopia.",
  keywords: [
    "cancer foundation Ethiopia",
    "NGO Ethiopia",
    "cancer support Addis Ababa",
    "cancer awareness Ethiopia",
    "oncology nonprofit Ethiopia",
    "Bravehearts Ethiopia",
  ],
  authors: [{ name: "Bravehearts of Ethiopia Cancer Foundation" }],
  creator: "Bravehearts of Ethiopia Cancer Foundation",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://braveheartsethiopia.org",
    siteName: "Bravehearts of Ethiopia Cancer Foundation",
    title: "Bravehearts of Ethiopia Cancer Foundation",
    description:
      "Fighting cancer with compassion, dignity, and hope across Ethiopia.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bravehearts of Ethiopia Cancer Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bravehearts of Ethiopia Cancer Foundation",
    description:
      "Fighting cancer with compassion, dignity, and hope across Ethiopia.",
    images: ["/og-image.jpg"],
    creator: "@braveheartseth",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  width: "device-width",
  initialScale: 1,
};

// ─── Root Layout ──────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Inline theme script — prevents flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var stored = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = stored === 'dark' || stored === 'light'
                    ? stored
                    : prefersDark ? 'dark' : 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={cn(inter.variable, "font-sans antialiased flex flex-col min-h-screen")}
      >
        {/* Skip to main content (accessibility) */}
        <a
          href="#main-content"
          className={cn(
            "fixed left-4 top-4 z-[100] -translate-y-20 rounded-lg",
            "bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-lg",
            "transition-transform focus:translate-y-0",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          )}
        >
          Skip to main content
        </a>

        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

// ─── cn helper (inline to avoid import in layout) ─────────
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}