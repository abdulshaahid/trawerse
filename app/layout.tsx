import type React from "react"
import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { MouseProvider } from "@/lib/mouse-context"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/constants"
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/seo"
import "./globals.css"

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
}

const bricolageGrotesque = Bricolage_Grotesque({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bricolage",
  display: 'swap',
  preload: false,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "software development company",
    "mobile app development company",
    "SaaS development agency",
    "ERP and CRM development",
    "custom software development",
    "e-commerce development",
    "web development company",
    "startup MVP development",
    "UI/UX design agency",
    "full-stack software studio",
    "digital product studio",
    "Trawerse",
  ],
  authors: [{ name: "passionate developers" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  manifest: "/site.webmanifest",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  appleWebApp: {
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
    capable: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-96x96.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - ${SITE_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    creator: "@trawersedev",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* ── Resource Hints for Critical Third-Party Origins ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
        <link rel="dns-prefetch" href="https://vitals.vercel-insights.com" />

        {/* ── Structured Data ── */}
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />

        {/* ── Lock Large Viewport Height on Mobile (Prevents squishing when browser bars appear/disappear) ── */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var doc=document.documentElement;var isTouch='ontouchstart' in window||(navigator.maxTouchPoints>0);function getLargeHeight(){if(isTouch&&window.screen){var isP=window.innerHeight>window.innerWidth;var sDim=isP?Math.max(window.screen.height,window.screen.width):Math.min(window.screen.height,window.screen.width);var maxPossible=isP?(sDim-54):(sDim-24);return Math.max(window.innerHeight,maxPossible);}return window.innerHeight;}doc.style.setProperty('--actual-viewport-height',getLargeHeight()+'px');var lastW=window.innerWidth;function onResize(){var w=window.innerWidth;if(!isTouch){doc.style.setProperty('--actual-viewport-height',window.innerHeight+'px');}else if(Math.abs(w-lastW)>60){lastW=w;doc.style.setProperty('--actual-viewport-height',getLargeHeight()+'px');}}window.addEventListener('resize',onResize,{passive:true});window.addEventListener('orientationchange',function(){setTimeout(function(){lastW=window.innerWidth;doc.style.setProperty('--actual-viewport-height',getLargeHeight()+'px');},150);},{passive:true});}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${bricolageGrotesque.className} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MouseProvider>
            {children}
            <Analytics />
          </MouseProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
