import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";

export default function FinalCTA() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Quero falar com um especialista sobre o JYZE.AI');
    const whatsappUrl = `https://wa.me/5533997001663?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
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
        
        <button 
          onClick={handleWhatsAppClick}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-base md:text-lg font-semibold text-white bg-chart-2 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-chart-2/50 active:scale-95 animate-bounce-subtle"
          data-testid="button-whatsapp"
        >
          <span className="relative z-10 flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Falar com Especialista no WhatsApp
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-chart-2 via-chart-2/80 to-chart-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
        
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
