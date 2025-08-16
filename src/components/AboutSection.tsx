import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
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
      id="sobre" 
      className="h-screen py-32 relative flex items-end w-full pb-4"
      style={{
        backgroundImage: `url('/lovable-uploads/dda74b69-c763-41b6-bcde-b07ecc354254.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;