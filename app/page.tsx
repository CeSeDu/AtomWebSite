import AboutSection from "@/components/AboutSection";
import Courses from "@/components/Courses";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className=" min-h-screen">
      <Hero />
      {/* <Features /> */}
      <AboutSection />
      <Stats />
      <Courses />
      <Testimonials />
      <Footer />
    </main>
  );
}