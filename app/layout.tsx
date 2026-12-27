import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://zenvasol.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zenvasol — Web Platforms, Mobile Apps & Custom ERP Studio",
    template: "%s | Zenvasol",
  },
  description:
    "Zenvasol is an independent software engineering studio building high-speed Web Platforms, offline-first Mobile Applications, and Custom ERP Systems.",
  keywords: [
    "Zenvasol",
    "Custom ERP Development",
    "Web Platform Engineering",
    "Mobile App Studio",
    "Next.js Engineering Studio",
    "Enterprise Software Architecture",
  ],
  authors: [{ name: "Zenvasol Engineering Studio", url: siteUrl }],
  creator: "Zenvasol",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Zenvasol",
    title: "Zenvasol — Architectural Web, Mobile & Custom ERP Engineering",
    description:
      "Bespoke Web Platforms, Mobile Applications, and Custom ERP Systems engineered with Swiss-grid precision.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenvasol — Web Platforms, Mobile Apps & Custom ERP Studio",
    description:
      "Bespoke Web Platforms, Mobile Applications, and Custom ERP Systems engineered with Swiss-grid precision.",
  },
  icons: {
    icon: "/brand/zenvasol-icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9FA" },
    { media: "(prefers-color-scheme: dark)", color: "#090E1A" },
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zenvasol",
  url: siteUrl,
  email: "hello@zenvasol.com",
  description:
    "Independent software engineering studio building bespoke Web Platforms, Mobile Applications, and Custom ERP Systems.",
  sameAs: [
    "https://github.com/zenvasol",
    "https://linkedin.com/company/zenvasol",
    "https://x.com/zenvasol",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={200}>
            <SiteHeader />
            <main className="flex-1 pt-20">{children}</main>
            <SiteFooter />
            <Toaster position="bottom-right" richColors />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
