import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Nunca mais perca um pedido",
  "Economize horas de trabalho",
  "Aumente seu faturamento",
  "Atendimento 24/7 automático",
  "Relatórios instantâneos",
  "Zero conhecimento técnico necessário",
  "Integração simples com WhatsApp",
  "Impressão automática na cozinha",
  "Histórico completo de clientes",
  "Análise de vendas em tempo real",
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Resumo de <span className="text-primary">Vantagens</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Tudo que você ganha ao usar JYZE.AI
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
              data-testid={`benefit-${index}`}
            >
              <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
              <span className="text-lg">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
