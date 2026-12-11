import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WalletProvider from "@/components/wallet/WalletProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "BakePass",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <div className="flex min-h-dvh flex-col">
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Header />
            <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
              {children}
            </main>
            <Footer />
          </div>
        </WalletProvider>
      </body>
    </html>
  );
}
