import Header from "@/components/header";
import HeroSlideshow from "@/components/hero-slideshow";
import Statistics from "@/components/statistics";
import AboutSection from "@/components/about-section";
import ValuesSection from "@/components/values-section";
import VideoSection from "@/components/video-section";
import PartnersSection from "@/components/partners-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Header />
      <HeroSlideshow />
      <Statistics />
      <AboutSection />
      <ValuesSection />
      <VideoSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
