import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Smog from "@/components/Smog";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tributum.in"),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `%s | ${site.name}`,
  },
  description: site.summary,
  openGraph: {
    title: site.name,
    description: site.summary,
    images: ["/logo-full.png"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#c8161d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Smog fixed variant="light" />
        <Header />
        {/* Framed sheet — inset from the window like a printed page */}
        <div className="px-2 pb-2 pt-[76px] sm:px-4 sm:pb-4 sm:pt-[88px] lg:px-6 lg:pb-6">
          <main id="main" className="mx-auto max-w-[1400px] overflow-hidden rounded-t-[22px] sm:rounded-t-[28px]">
            {children}
          </main>
          <div className="mx-auto max-w-[1400px]">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
