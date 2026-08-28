import { Inter } from "next/font/google";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/globals.scss";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata = {
  metadataBase: new URL("https://hieutt.id.vn"),
  title: {
    default: "hieutt's portfolio",
    template: "%s | hieutt",
  },
  description:
    "Portfolio of hieutt - Bachelor of Information Technology. Computer vision research, web development, and DevOps.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "192x192" }],
  },
  openGraph: {
    title: "hieutt's portfolio",
    description:
      "Portfolio of hieutt - Bachelor of Information Technology. Computer vision research, web development, and DevOps.",
    url: "https://hieutt.id.vn",
    siteName: "hieutt's portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "hieutt's portfolio",
      },
      {
        url: "/profile.webp",
        width: 1477,
        height: 2216,
        alt: "hieutt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "hieutt's portfolio",
    description:
      "Portfolio of hieutt - Bachelor of Information Technology. Computer vision research, web development, and DevOps.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://hieutt.id.vn/#website",
      url: "https://hieutt.id.vn",
      name: "hieutt's portfolio",
      description: "Portfolio of hieutt - Bachelor of Information Technology.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": "https://hieutt.id.vn/#person",
      name: "Truong Trung Hieu",
      alternateName: "hieutt",
      url: "https://hieutt.id.vn",
      image: "https://hieutt.id.vn/profile.webp",
      jobTitle: "Software Engineer",
      knowsAbout: [
        "Computer Vision",
        "Web Development",
        "DevOps",
        "Next.js",
        "React",
      ],
    },
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d1224",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#16f2b3] focus:text-gray-900 focus:rounded">
          Skip to content
        </a>
        <main id="main-content" className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Navbar />
          {children}
          <Analytics />
          <SpeedInsights />
          <ScrollToTop />
        </main>
        <Footer />
      </body>
    </html>
  );
}
