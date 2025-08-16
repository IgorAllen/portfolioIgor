import { Card, CardContent } from "@/components/ui/card";

const AboutSectionExtended = () => {
  const skills = [
    "Identidade Visual",
    "Design Editorial", 
    "Branding",
    "Ilustração",
    "Design Digital",
    "Typography"
  ];

  return (
    <section 
      className="h-screen pb-20 relative flex items-start w-full"
      style={{
        backgroundImage: `url('/lovable-uploads/d3c33cb4-4acb-45f0-9034-374f043c4df8.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Título "Sobre" posicionado no início da parte branca à esquerda */}
      <div className="absolute -top-48 left-16 z-20">
        <h2 
          className="font-aksara-bali text-5xl font-bold"
          style={{ color: '#231F20' }}
        >
          Sobre
        </h2>
      </div>

      <div className="absolute -top-20 left-0 right-0 z-10 flex justify-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <p className="text-custom-dark font-aclonica text-3xl leading-relaxed text-center mb-1">
                Sou Programador Full Stack, Designer Gráfico e<br />
                Gestor de Tráfego especializado em restaurantes e<br />
                lojas de roupas. Crio sites que vendem, marcas que<br />
                encantam e anúncios que convertem — tudo para<br />
                colocar seu negócio no topo e na mente dos clientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionExtended;