import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // <--- İşte navbar'ı düzeltecek satır bu!
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
    colors: {
        // SENİN BELİRLEDİĞİN PALET
        primary: "#2cb7c9",   // Ana Renk (Turkuaz - Butonlar, Öne çıkanlar)
        secondary: "#a4aeaf", // İkincil Renk (Gümüş - Pasif yazılar, kenarlıklar)
        dark: "#413c42",      // Koyu Renk (Antrasit - Başlıklar, Footer, Koyu zeminler)
        white: "#ffffff",    // Beyaz
      },
  },
  plugins: [],
};
export default config;