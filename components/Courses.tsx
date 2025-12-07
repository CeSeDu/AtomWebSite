import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Yazılım Geliştirme",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
    description: "Web, Mobil ve Yapay Zeka alanlarında kodlama dünyasına adım atın.",
    count: "12 Eğitim"
  },
  {
    title: "Robotik & Kodlama",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
    description: "Algoritma mantığını donanımla birleştirip geleceği inşa edin.",
    count: "8 Eğitim"
  },
  {
    title: "Siber Güvenlik",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    description: "Dijital dünyadaki verileri korumayı ve sistem açıklarını öğrenin.",
    count: "5 Eğitim"
  },
  {
    title: "Tasarım & Medya",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=600",
    description: "UI/UX, Grafik Tasarım ve Video Kurgu ile hayal gücünüzü konuşturun.",
    count: "7 Eğitim"
  }
];

export default function Courses() {
    return(
 <section className="py-24 bg-gray-50" id="egitimler">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Başlık Alanı */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Eğitim Alanlarımız</h2>
            <p className="text-gray-600 max-w-xl">
              Geleceğin yetkinliklerini kazanabileceğiniz, proje odaklı eğitim programlarımız.
            </p>
          </div>
          <Link 
            href="/egitimler" 
            className="group flex items-center gap-2 text-primary font-semibold hover:text-blue-700 transition-colors"
          >
            Tümünü Gör <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Kurs Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Resim Alanı */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Sol üstteki etiket */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-900">
                  {item.count}
                </div>
              </div>

              {/* İçerik Alanı */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <span className="text-sm font-semibold text-primary underline decoration-transparent group-hover:decoration-blue-600 underline-offset-4 transition-all">
                  Detayları İncele
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    );
}