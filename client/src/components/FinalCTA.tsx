import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";

export default function FinalCTA() {
  const handleWhatsAppClick = () => {
    console.log('WhatsApp contact clicked');
  };

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-block mb-6">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
            Transforme Seu Negócio Hoje
          </span>
        </div>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Assuma o Controle Total do Seu{" "}
          <span className="text-primary">Negócio Agora</span>
        </h2>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Fale com um especialista e veja na prática como o JYZE.AI vai transformar sua operação.{" "}
          <span className="text-foreground font-semibold">Sem compromisso.</span>
        </p>
        
        <Button 
          size="lg" 
          className="text-lg px-8 py-6 bg-chart-2 hover:bg-chart-2/90"
          onClick={handleWhatsAppClick}
          data-testid="button-whatsapp"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          FALAR COM ESPECIALISTA NO WHATSAPP
        </Button>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span>Resposta imediata</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span>Sem compromisso</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span>Suporte dedicado</span>
          </div>
        </div>
      </div>
    </section>
  );
}
