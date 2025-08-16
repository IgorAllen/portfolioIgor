import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="h-screen flex items-center justify-center relative overflow-hidden bg-header-bg">
      {/* <div className="absolute inset-0 bg-hero-gradient opacity-10"></div> */}
      
      <div className="container mx-auto px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Conteúdo do texto - lado esquerdo */}
          <div className="text-left">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-text-gradient bg-clip-text text-transparent font-modern-antiqua">
              Igor Allen
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <Button 
                size="lg" 
                onClick={() => scrollToSection("projetos")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              >
                Ver Projetos
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open("https://wa.me/5563984858425", "_blank")}
                className="border-border hover:bg-secondary"
              >
                Entre em Contato
              </Button>
            </div>
            
            <div className="mt-32">
              <img 
                src="/lovable-uploads/e25014a8-6f97-4e07-9a11-f3894ed4a1ba.png" 
                alt="Design adicional" 
                className="max-w-full h-auto"
              />
            </div>
          </div>

          {/* Imagem - lado direito */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-glow">
                <img 
                  src="/lovable-uploads/c78f92b8-fe99-47b8-89c5-e58a43b92440.png" 
                  alt="Igor Allen - Perfil" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;