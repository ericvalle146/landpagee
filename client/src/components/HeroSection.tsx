import { Button } from "@/components/ui/button";
import logoImage from "@assets/logo_final (1)_1759403458977.png";

export default function HeroSection() {
  return (
    <section className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-12">
          <img 
            src={logoImage} 
            alt="JYZE.AI Logo" 
            className="h-12 md:h-16 mb-8"
            data-testid="img-logo"
          />
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl">
            Sua Operação de Delivery no{" "}
            <span className="text-primary">Piloto Automático</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
            A inteligência artificial que organiza, gerencia e imprime seus pedidos de WhatsApp para você focar no que realmente importa.
          </p>
          
          <Button 
            size="lg" 
            className="text-lg px-8 py-6"
            data-testid="button-automatizar"
          >
            QUERO AUTOMATIZAR MEU DELIVERY
          </Button>
        </div>
      </div>
    </section>
  );
}
