'use client'; 

import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

export default function ContactForm() {
  const [state, handleSubmit] = useForm("BURAYA_FORMSPREE_ID_GELECEK");

  if (state.succeeded) {
      return (
        <div className="bg-green-50 text-green-700 p-6 rounded-lg text-center border border-green-100">
            <h3 className="text-xl font-bold mb-2">Mesaj Gönderildi! 🚀</h3>
            <p>En kısa sürede sana dönüş yapacağız.</p>
        </div>
      );
  }

  return (
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
            Adınız Soyadınız
          </label>
          <input
            id="name"
            type="text" 
            name="name"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            placeholder="Örn: Sena Durmuş"
            required
          />
          <ValidationError prefix="Name" field="name" errors={state.errors} />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
            E-posta Adresi
          </label>
          <input
            id="email"
            type="email" 
            name="email"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            placeholder="ornek@mail.com"
            required
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
            Mesajınız
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
            placeholder="Projenizden bahsedin..."
            required
          />
          <ValidationError prefix="Message" field="message" errors={state.errors} />
        </div>

        <button 
          type="submit" 
          disabled={state.submitting}
          className="w-full py-3.5 px-6 rounded-lg bg-primary hover:bg-blue-700 text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state.submitting ? 'Gönderiliyor...' : (
            <>
              Gönder ✈️
            </>
          )}
        </button>
      </form>
  );
}