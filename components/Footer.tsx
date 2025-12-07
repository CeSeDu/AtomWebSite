import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* 1. SÜTUN: LOGO VE AÇIKLAMA */}
          <div>
            <div className="flex items-center gap-2 mb-6">
               <div className="relative w-32 h-10">
                 {/* Beyaz zeminli logo yerine, şeffaf/beyaz logo kullanmak daha iyidir. 
                     Şimdilik mevcut logoyu kullanıyoruz. */}
                 <Image 
                   src="/images/logo.png" 
                   alt="ATOM Logo" 
                   fill
                   className="object-contain brightness-0 invert" // Logoyu beyaza çevirir
                 />
               </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Genç İHH ATOM, ümmetin sesi olma idealini teknoloji ve akademiyle yükselten gençlerin hareketidir. Geleceğin teknolojilerini manevi değerlerimizle harmanlıyoruz.
            </p>
          </div>

          {/* 2. SÜTUN: HIZLI LİNKLER */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Hızlı Erişim</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link></li>
              <li><Link href="#hakkimizda" className="hover:text-primary transition-colors">Hakkımızda</Link></li>
              <li><Link href="#egitimler" className="hover:text-primary transition-colors">Eğitimler</Link></li>
              <li><Link href="#projeler" className="hover:text-primary transition-colors">Projelerimiz</Link></li>
              <li><Link href="/iletisim" className="hover:text-primary transition-colors">İletişim</Link></li>
            </ul>
          </div>

          {/* 3. SÜTUN: İLETİŞİM */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">İletişim</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>İstanbul, Türkiye<br />(Genç İHH Genel Merkezi)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+90 212 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>iletisim@gencihhatom.com</span>
              </li>
            </ul>
          </div>

          {/* 4. SÜTUN: SOSYAL MEDYA */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Bizi Takip Edin</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-primary -600 hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-primary -400 hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-pink-600 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-primary -700 hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

  {/* ALT ÇİZGİ VE KREDİ ALANI */}
        <div className="border-t border-gray-800 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          
          {/* Sol Taraf: Kurumun Telif Hakkı */}
          <p>&copy; {new Date().getFullYear()} Genç İHH ATOM. Tüm hakları saklıdır.</p>
          
          {/* Sağ Taraf: SENİN İMZAN */}
          <p className="flex items-center gap-1">
           Designed & Developed by
            <a 
              href="https://senadurmus.dev" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-900 hover:text-white font-semibold transition-colors flex items-center gap-1"
            >
              senadurmus.dev
            </a>
          </p>

        </div>

      </div>
    </footer>
  );
}