"use client";

import { useState } from "react";
import Image from "next/image"; // Resim eklemek için bunu çağırdık
import { MapPin, Search, User, Mail } from "lucide-react";
import Footer from "@/components/Footer";

const cities = [
  {
    id: 1,
    name: "İstanbul",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 2,
    name: "Kocaeli",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 3,
    name: "Sakarya",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 4,
    name: "Yalova",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 5,
    name: "Bursa",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 6,
    name: "Balıkesir",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 7,
    name: "Çanakkale",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 8,
    name: "İzmir",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 9,
    name: "Manisa",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 10,
    name: "Kütahya",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 11,
    name: "Uşak",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 12,
    name: "Muğla",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 13,
    name: "Antalya",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 14,
    name: "Adana",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 15,
    name: "Osmaniye",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 16,
    name: "Hatay",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 17,
    name: "Kilis",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 18,
    name: "Gaziantep",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 19,
    name: "Kahramanmaraş",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 20,
    name: "Kayseri",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 21,
    name: "Sivas",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 22,
    name: "Yozgat",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 23,
    name: "Malatya",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 24,
    name: "Elazığ",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 25,
    name: "Tunceli",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 26,
    name: "Erzurum",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 27,
    name: "Trabzon",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 28,
    name: "Sinop",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 29,
    name: "Zonguldak",
    coordinator: "İsim Soyisim",

    status: "Aktif"
  },
  {
    id: 30,
    name: "Karabük",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 31,
    name: "Ankara",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 32,
    name: "Eskişehir",
    coordinator: "İsim Soyisim",
    email: "eskisehir@atom.org.tr",
    status: "Aktif"
  },
  {
    id: 33,
    name: "Konya",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
  {
    id: 34,
    name: "Kırıkkale",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  },
    {
    id: 35,
    name: "Van",
    coordinator: "İsim Soyisim",
    status: "Aktif"
  }
];

export default function CitiesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCities = cities.filter((city) =>
    city.name.toLocaleLowerCase("tr").includes(searchTerm.toLocaleLowerCase("tr"))
  );

  return (
    <main className="p-0 m-0">
      <div className="min-h-screen bg-gray-50 pb-20">
      {/* HEADER */}
      <div className="bg-dark text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bulunduğumuz İller</h1>
          <p className="text-secondary text-lg max-w-2xl mx-auto mb-8">
             Türkiye&#39;nin dört bir yanında, teknolojiyi ve maneviyatı harmanlayan gençlerle buluşuyoruz.
          </p>

          <div className="max-w-md mx-auto relative mb-10">
            <input
              type="text"
              placeholder="Şehir ara... (Örn: Konya)"
              className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 shadow-lg focus:ring-4 focus:ring-primary/50 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-4 text-gray-400 w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        
        <div className="mb-12 bg-white p-4 rounded-xl shadow-lg ">
            <div className="relative w-full h-[300px] md:h-[500px]">
                <Image 
                    src="/images/map.png" 
                    alt="ATOM Türkiye Haritası"
                    fill
                    className="object-contain"
                    priority
                />
            </div>
            <p className="text-center text-sm text-gray-400 mt-4">
                * Haritada işaretli illerde aktif faaliyetlerimiz bulunmaktadır.
            </p>
        </div>

        {/* LİSTE ALANI */}
        {filteredCities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((city) => (
               <div key={city.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/30 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{city.name}</h3>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${city.status === "Aktif" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {city.status}
                      </span>
                  </div>
                  
                  <div className="space-y-3 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-3 text-gray-600">
                      <User className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Sorumlu: <span className="font-semibold text-gray-800">{city.coordinator}</span></span>
                    </div>


              
                  </div>
               </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
             <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
             <h3 className="text-xl font-bold text-gray-900">Sonuç Bulunamadı</h3>
             <p className="text-gray-500">Aradığınız kriterlere uygun bir ilimiz henüz yok.</p>
          </div>
        )}
      </div>
     </div>
            <Footer />
    </main>

  );

}

