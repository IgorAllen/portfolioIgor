import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import AboutSectionExtended from "@/components/AboutSectionExtended";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <AboutSectionExtended />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
