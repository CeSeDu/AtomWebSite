"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";


const navItems = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Bulunduğumuz İller", href: "/iller" },
//   { name: "Eğitimler", href: "/egitimler" },
  { name: "Projelerimiz", href: "/#egitimler" },
//   { name: "Blog", href: "/blog" },
  { name: "Hakkımızda", href: "/#hakkimizda" },
  { name: "İletişim", href: "/iletisim" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Link href="/">
                <Image 
                  src="/images/logo.png" 
                  alt="ATOM Platform Logo" 
                  width={150} 
                  height={50} 
                  className="object-contain"
                  priority
                />
            </Link>
          </div>

          {/* MASAÜSTÜ MENÜ */}
          <div className="hidden md:flex space-x-6 items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary font-medium transition-colors text-sm uppercase tracking-wide"
              >
                {item.name}
              </Link>
            ))}
            
            <Link 
              href="https://ihh.org.tr/basvuru/ATOMTeknolojitak%C4%B1m%C4%B1"
              className="bg-primary -600 hover:bg-primary text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg text-sm "
            >
              Bize Katıl
            </Link>
          </div>

          {/* MOBİL MENÜ BUTONU */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBİL MENÜ AÇILIR KISIM */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full h-screen">
          <div className="px-4 pt-4 pb-8 space-y-2 flex flex-col items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-4 text-lg font-medium text-gray-700 hover:text-primary hover:bg-gray-50 w-full text-center border-b border-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
             <Link
                href="/bize-katil"
                className="block mt-6 px-8 py-4 bg-primary -600 text-white rounded-full font-bold text-lg"
                onClick={() => setIsOpen(false)}
              >
                Bize Katıl
              </Link>
          </div>
        </div>
      )}
    </nav>
  );
}