import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "Tahanan Stays — Vacation homes across the Philippines", template: "%s · Tahanan Stays" },
  description: "Book private vacation homes in Siargao, Baguio, Batangas, Tagaytay, Cebu and Manila directly with the owner.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          {/* Floating chat button: <ChatButton /> from @/components/ChatButton (added by the pages agent) */}
        </LanguageProvider>
      </body>
    </html>
  );
}
