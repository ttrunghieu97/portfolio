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
  title: "hieutt's portfolio",
  description: "Portfolio of hieutt - Bachelor of Information Technology. Computer vision research, web development, and DevOps.",
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: "hieutt's portfolio",
    description: "Bachelor of Information Technology - Computer Vision, Web Dev, DevOps",
    type: "website",
  },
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
