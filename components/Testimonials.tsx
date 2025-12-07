import Image from "next/image";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmet Yılmaz",
    role: "Yazılım Geliştirme Mezunu",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200",
    comment: "ATOM sayesinde sıfırdan kodlama öğrendim. Eğitmenlerin ilgisi ve projeye dayalı öğrenme modeli beni sektöre hazırladı. Şimdi kendi projelerimi geliştiriyorum.",
    rating: 5
  },
  {
    name: "Zeynep Kaya",
    role: "Robotik Atölyesi Öğrencisi",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    comment: "Teorik bilgiden çok pratiğe önem vermeleri harika. Robotik kodlama derslerinde yaptığımız projelerle TEKNOFEST'e katılma şansı bulduk.",
    rating: 5
  },
  {
    name: "Mehmet Demir",
    role: "Siber Güvenlik Kursiyeri",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    comment: "Buradaki arkadaşlık ortamı ve manevi atmosfer, teknik eğitimle birleşince ortaya mükemmel bir deneyim çıkıyor. Herkese tavsiye ederim.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white" id="yorumlar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Öğrencilerimiz Ne Diyor?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Eğitimlerimize katılan gençlerin başarı hikayeleri ve deneyimleri bizim en büyük referansımız.
          </p>
        </div>

        {/* Yorum Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-8 rounded-2xl relative border border-gray-100 hover:shadow-lg transition-shadow"
            >
              {/* Alıntı İkonu (Süsleme) */}
              <Quote className="absolute top-8 right-8 w-8 h-8 text-blue-100" />

              {/* Yıldızlar */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < item.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} 
                  />
                ))}
              </div>

              {/* Yorum Metni */}
              <p className="text-gray-700 italic mb-8 leading-relaxed">
                {item.comment}
              </p>

              {/* Kullanıcı Bilgisi (Alt Kısım) */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                  <p className="text-primary text-xs font-medium">{item.role}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}