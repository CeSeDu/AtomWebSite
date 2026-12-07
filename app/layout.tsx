import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; // Burası önemli

const inter = Inter({ subsets: ["latin"] });



export const metadata: Metadata = {
  title: "ATOM Eğitim Platformu",
  description: "Geleceğin Becerilerini Bugün Öğrenin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Navbar />
        <main className="pt-20"> 
          {children}
        </main>
      </body>
    </html>
  );
}