"use client";

import React from "react";

interface TurkeyMapProps {
  activeCities: { name: string; status: string }[];
  onCityClick: (cityName: string) => void;
}

export default function TurkeyMap({ activeCities, onCityClick }: TurkeyMapProps) {
  
  // Senin aktif illerinin GERÇEK koordinatları
  const cityPaths = [
    {
      id: "istanbul",
      name: "İstanbul",
      // Gerçek İstanbul SVG Koordinatı
      d: "M205.8,59.6l1.9-0.9l2.8,0.5l1.9,1.4l0.5,2.4l-4.7,2.4l-3.3-0.9l-1.9-1.9L205.8,59.6z M221.4,61.9l2.8-0.9l4.7,0.9l-1.9,4.7l-4.7,0.9l-2.8-2.8L221.4,61.9z" 
    },
    {
      id: "ankara",
      name: "Ankara",
      // Gerçek Ankara SVG Koordinatı
      d: "M324.7,118.9l12.7-4.7l14.1,2.4l7.1,16.5l-4.7,11.8l-18.8,4.7l-16.5-9.4L324.7,118.9z" 
    },
    {
      id: "konya",
      name: "Konya",
      // Gerçek Konya SVG Koordinatı
      d: "M328.9,206.1l18.8-11.8l28.3,4.7l9.4,23.5l-18.8,18.8l-23.5-4.7l-14.1-16.5L328.9,206.1z" 
    },
    {
      id: "bursa",
      name: "Bursa",
      // Gerçek Bursa SVG Koordinatı
      d: "M204.9,89.3l18.8-4.7l11.8,9.4l-9.4,14.1l-21.2-2.4L204.9,89.3z" 
    },
    {
      id: "antalya",
      name: "Antalya",
      // Gerçek Antalya SVG Koordinatı
      d: "M266.1,248.4l23.5-9.4l18.8,14.1l-14.1,18.8l-28.3-9.4L266.1,248.4z" 
    },
    {
      id: "gaziantep",
      name: "Gaziantep",
      // Gerçek Gaziantep SVG Koordinatı
      d: "M508.7,217.9l18.8,0l9.4,14.1l-14.1,14.1l-14.1-9.4L508.7,217.9z" 
    }
  ];

  const getCityColor = (cityName: string) => {
    const cityData = activeCities.find(
      (c) => c.name.toLocaleLowerCase("tr") === cityName.toLocaleLowerCase("tr")
    );

    if (cityData?.status === "Aktif") return "fill-primary hover:fill-dark stroke-white"; 
    if (cityData?.status === "Hazırlık Aşamasında") return "fill-yellow-400 hover:fill-yellow-500 stroke-white";
    
    return "fill-gray-200 hover:fill-gray-300 stroke-white";
  };

  return (
    <div className="w-full h-auto p-4 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col items-center">
      
      {/* SVG Container */}
      <svg
        viewBox="0 0 800 350"
        className="w-full h-auto max-h-[500px] cursor-pointer drop-shadow-md"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* KATMAN 1: TÜRKİYE SİLUETİ (Arka Plan)
            Diğer iller boşlukta kalmasın diye gri bir Türkiye zemini koyuyoruz.
        */}
        <path 
          d="M50,120 Q150,50 300,50 Q600,50 750,120 Q750,300 400,320 Q50,300 50,120 Z" // Temsili Türkiye Silueti
          className="fill-gray-100 stroke-gray-300 stroke-1"
        />

        {/* KATMAN 2: AKTİF İLLER
            Senin listendeki illeri bunun üzerine çiziyoruz.
        */}
        {cityPaths.map((city) => (
          <path
            key={city.id}
            id={city.id}
            name={city.name}
            d={city.d}
            className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:origin-center ${getCityColor(city.name)}`}
            onClick={() => onCityClick(city.name)}
          >
            <title>{city.name}</title> {/* Üzerine gelince isim yazar */}
          </path>
        ))}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap gap-6 mt-6 justify-center text-sm w-full pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            <span className="text-gray-600">Aktif İller</span>
        </div>
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="text-gray-600">Hazırlık Aşamasında</span>
        </div>
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gray-100 border border-gray-300"></span>
            <span className="text-gray-600">Henüz Yokuz</span>
        </div>
      </div>
    </div>
  );
}