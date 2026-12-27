import type { Metadata, Viewport } from "next";
import {
  Atkinson_Hyperlegible,
  Chakra_Petch,
  Geist,
  Geist_Mono,
} from "next/font/google";
import { SiteMotionShell } from "./components/motion/SiteMotionShell";
import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import { THEME_BOOTSTRAP_SCRIPT } from "./theme/themePreference";
import "./globals.css";
import "./styles/accessibility-prefs.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const myceliaAgent = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mycelia-agent",
  display: "swap",
});

const dyslexiaFont = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-dyslexia",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myceliainteractive.com"),
  title: "Mycelia Interactive LLC | Creative & Media Studio",
  description:
    "Mycelia Interactive LLC is an independent creative and media studio developing original films, video production, stories, interactive experiences, games, music, and AI-powered projects.",
  authors: [{ name: "Mycelia Interactive LLC" }],
  creator: "Mycelia Interactive LLC",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/assets/images/favicon-32.png", sizes: "32x32", type: "image/png" },
      {
        url: "/assets/images/favicon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: "/assets/images/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.myceliainteractive.com",
    title: "Mycelia Interactive LLC | Creative & Media Studio",
    description:
      "An independent creative and media studio developing original films, video production, stories, interactive experiences, games, music, and AI-powered projects.",
    siteName: "Mycelia Interactive LLC",
    images: [
      {
        url: "/assets/images/og-studio.jpg",
        width: 1200,
        height: 630,
        alt: "Mycelia Interactive LLC",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FAFAF8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${myceliaAgent.variable} ${dyslexiaFont.variable} antialiased flex flex-col min-h-screen`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[var(--z-site-skip-link)] focus:rounded-lg focus:bg-studio-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[color:var(--studio-accent-fg)] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-grow">
          <SiteMotionShell>{children}</SiteMotionShell>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
