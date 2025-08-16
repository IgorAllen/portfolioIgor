import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você pode integrar com um serviço de email
    alert("Mensagem enviada! Entrarei em contato em breve.");
  };

  return (
    <section id="contato" className="h-screen py-20 bg-secondary/20 flex flex-col justify-center">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-text-gradient bg-clip-text text-transparent font-aksara-bali">
            Contato
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Vamos trabalhar juntos? Entre em contato e vamos conversar sobre seu projeto
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-primary">Entre em Contato</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Estou sempre aberto a novos projetos e colaborações. Se você tem uma ideia 
                ou precisa de ajuda com design, ficarei feliz em conversar.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">@</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">contatoigorallencsta</p>
                </div>
              </div>
              
            </div>
          </div>
          
          <Card className="bg-card shadow-card border-border">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      Nome
                    </label>
                    <Input 
                      required
                      className="bg-secondary border-border focus:border-primary"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      Email
                    </label>
                    <Input 
                      type="email"
                      required
                      className="bg-secondary border-border focus:border-primary"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">
                    Assunto
                  </label>
                  <Input 
                    required
                    className="bg-secondary border-border focus:border-primary"
                    placeholder="Sobre o que você gostaria de falar?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">
                    Mensagem
                  </label>
                  <Textarea 
                    required
                    className="bg-secondary border-border focus:border-primary min-h-[120px]"
                    placeholder="Conte-me mais sobre seu projeto..."
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                  size="lg"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;