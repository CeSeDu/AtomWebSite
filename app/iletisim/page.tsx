import React from 'react';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <main >
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 lg:p-8">


      {/* Ana Kart */}
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        
        {/* SOL: Görsel Alanı */}
        <div className="relative bg-gray-900 h-64 lg:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" 
            alt="Ofis Çalışma Masası"
            className="w-full h-full object-cover opacity-75"
          />
 
        </div>

        {/* SAĞ: Form Alanı */}
        <div className="p-8 lg:p-12 flex flex-col justify-center bg-white">
          
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Tanışalım mı? 👋
            </h1>
            <p className="text-gray-500">
              Aşağıdaki formu doldurarak bize hemen ulaşabilirsin.
            </p>
          </div>

          <ContactForm />

          {/* Alt Bilgi */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
             <p className="text-sm text-gray-500 mb-1">Doğrudan e-posta:</p>
             <a href="mailto:iletisim@atom.org.tr" className="text-blue-600 font-semibold hover:underline">
               iletisim@atom.org.tr
             </a>
          </div>

        </div>

      </div>
            </div>
      <Footer />
    </main>
  );
}