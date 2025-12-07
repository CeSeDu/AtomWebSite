"use client"; 

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const stats = [
    { label: "Aktif Öğrenci", value: 500, suffix: "+" }, // 
    { label: "Düzenlenen Eğitim", value: 40, suffix: "+" },
    { label: "Gönüllü Eğitmen", value: 100, suffix: "+" },
    { label: "Bulunduğumuz İl", value: 30, suffix: "" },
  ];

  return (
    <section className="py-20 bg-dark text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Başlık */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Rakamlarla ATOM</h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Türkiye&#39;nin dört bir yanındaki gençlere teknoloji ve akademi sevgisi aşılıyoruz.
          </p>
        </div>

        {/* İstatistik Kutuları */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-4 group hover:bg-white/5 rounded-xl transition-colors">
              
              {/* Sayı Animasyonu */}
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {inView ? (
                  <CountUp 
                    end={stat.value}    
                    duration={2.5}      
                    separator="."    
                  />
                ) : (
                  0 
                )}
                <span>{stat.suffix}</span>
              </div>
              
              {/* Etiket */}
              <div className="text-lg text-secondary font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}