import { Target, Cpu, BookOpen, Share2, Anchor, Zap } from "lucide-react";

const units = [
  {
    icon: <Cpu className="w-8 h-8 text-primary" />,
    title: "Ar-Ge Birimi",
    description: "Yerli ve milli ürünler ortaya koymak için inovatif, çerçeve dışı düşünen ve projeleri planlayan merkez."
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Teknik Ekip",
    description: "Yazılım, Robotik, Siber Güvenlik gibi alanlarda takımlar kurarak projeleri hayata geçiren mutfak."
  },
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: "Eğitim Birimi",
    description: "Güncel teknolojileri takip ederek müfredat oluşturan ve nitelikli eğitmenler yetiştiren akademi."
  },
  {
    icon: <Share2 className="w-8 h-8 text-primary" />,
    title: "Tanıtım ve Medya",
    description: "Teknolojik çalışmaları ve vizyonumuzu doğru mecralarda duyuran, sponsorluk süreçlerini yöneten sesimiz."
  },
  {
    icon: <Anchor className="w-8 h-8 text-primary" />,
    title: "Strateji Birimi",
    description: "Deneyim ve tecrübe gerektiren konularda birimlere danışmanlık yapan çözüm merkezi."
  }
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-white" id="hakkimizda">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ÜST KISIM: BİZ KİMİZ? */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
              Biz Kimiz?
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Hayalperest Olmayan ama <br />
              <span className="text-primary">Hayal Kuran Gençler</span>
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Genç İHH ATOM; ümmetin daha iyi bir dünya düzeni için sesini yükseltebilecek, vakarlı duruşunu bozmadan teknoloji üreten gençlerin yapısıdır.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Amacımız; yetenekli ve azimli gençleri keşfedip onları cesaretlendirmek, teknolojik girişimlerde bulunmak ve tüm bunları bir dava şuuru içerisinde gerçekleştirmektir.
            </p>
          </div>
          
          {/* SAĞ TARAFA BİR GÖRSEL (Temsili) */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
             {/* Buraya kendi ekibinizin fotoğrafını koyacağız */}
             <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400">
                <span className="text-lg">Ekip Fotoğrafı Gelecek</span>
             </div>
          </div>
        </div>

        {/* ALT KISIM: BİRİMLERİMİZ (GRID YAPISI) */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900">Organizasyon Yapımız</h3>
            <p className="text-gray-500 mt-2">Teknolojiyi ve akademiyi birleştiren güçlü kadrolarımız.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-center">
            {units.map((unit, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:border-blue-200 transition-colors md:w-[45%] lg:w-[30%]">
                <div className="bg-white w-14 h-14 rounded-lg flex items-center justify-center shadow-sm mb-6 mx-auto">
                  {unit.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {unit.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {unit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}