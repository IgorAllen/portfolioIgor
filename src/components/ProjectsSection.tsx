import { Card, CardContent } from "@/components/ui/card";

const ProjectsSection = () => {
  const projects = [
    {
      id: 4,
      title: "Site Portfolio",
      category: "Landing page",
      description: "Criação de landing page para arquiteto"
    },
    {
      id: 5,
      title: "Sistema de estoque",
      category: "Sistema Sob Medida",
      description: "Criação de controle de estoque"
    },
    {
      id: 6,
      title: "UI/UX designer",
      category: "Design Digital",
      description: "Desenvolvimento da UI/UX de uma landing page"
    }
  ];

  return (
    <section id="projetos" className="h-screen py-20 flex flex-col justify-center">
      <div className="container mx-auto px-6">
        <div className="text-right mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-text-gradient bg-clip-text text-transparent font-aksara-bali">
            Projetos
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id}
              className="group bg-card shadow-card border-border hover:shadow-glow transition-smooth cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-hero-gradient opacity-60"></div>
                </div>
                
                <div className="p-6">
                  <div className="text-sm text-primary font-medium mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;