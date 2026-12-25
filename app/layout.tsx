import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BechedawAssistant from "@/components/BechedawAssistant";

export const metadata: Metadata = {
  title: "Bechedaw",
  description: "Marketplace for buying and selling listings",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BechedawAssistant />
        </Providers>
      </body>
    </html>
  );
}
