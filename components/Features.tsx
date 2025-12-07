import { BookOpen, Users, Award, Zap } from "lucide-react"; 
const features = [
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: "Uzman Eğitmenler",
    description: "Sektörün içinden gelen deneyimli mentorlarla birebir öğrenme fırsatı."
  },
  {
    icon: <BookOpen className="w-10 h-10 text-primary" />,
    title: "Güncel Müfredat",
    description: "Teknolojinin son trendlerine göre sürekli yenilenen dinamik içerikler."
  },
  {
    icon: <Award className="w-10 h-10 text-primary" />,
    title: "Sertifikalı Eğitim",
    description: "Eğitimleri başarıyla tamamla, yetkinliğini kanıtlayan sertifikanı al."
  },
];

export default function Features() {
  return (

    <section className="py-20 bg-gray-50">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Neden ATOM?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Geleceğin teknolojilerini, manevi değerlerimizle harmanlayarak sunuyoruz.
          </p>
        </div>

        {/* IZGARA (GRID) ALANI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              {/* İkon Kutusu */}
              <div className="bg-primary w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              
              {/* Yazılar */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}